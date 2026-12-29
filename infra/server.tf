# Look up the latest Ubuntu 24.04 LTS (x86) image published by Canonical
data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"]

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd-gp3/ubuntu-noble-24.04-amd64-server-*"]
  }
}

# Upload public SSH key
resource "aws_key_pair" "website" {
  key_name   = "website-key"
  public_key = var.ssh_public_key
}

# Firewall around the server
resource "aws_security_group" "website" {
  name        = "website-sg"
  description = "Website server firewall"
}

# SSH only allowed from my IP
resource "aws_vpc_security_group_ingress_rule" "ssh" {
  security_group_id = aws_security_group.website.id
  cidr_ipv4         = var.ssh_allowed_cidr
  from_port         = 22
  to_port           = 22
  ip_protocol       = "tcp"
}

# HTTP allowed from anywhere
resource "aws_vpc_security_group_ingress_rule" "http" {
  security_group_id = aws_security_group.website.id
  cidr_ipv4         = "0.0.0.0/0"
  from_port         = 80
  to_port           = 80
  ip_protocol       = "tcp"
}

# HTTPS allowed from anywhere
resource "aws_vpc_security_group_ingress_rule" "https" {
  security_group_id = aws_security_group.website.id
  cidr_ipv4         = "0.0.0.0/0"
  from_port         = 443
  to_port           = 443
  ip_protocol       = "tcp"
}

# Outbound allowed for everything (installing Docker, pulling image from GHCR)
resource "aws_vpc_security_group_egress_rule" "all" {
  security_group_id = aws_security_group.website.id
  cidr_ipv4         = "0.0.0.0/0"
  ip_protocol       = "-1" # -1 = all protocols and ports
}

resource "aws_instance" "website" {
  ami                    = data.aws_ami.ubuntu.id
  instance_type          = "t3.micro"
  key_name               = aws_key_pair.website.key_name
  vpc_security_group_ids = [aws_security_group.website.id]
  iam_instance_profile   = aws_iam_instance_profile.website.name
  user_data = templatefile("${path.module}/server/user_data.sh.tftpl", {
    compose   = file("${path.module}/server/compose.yaml")
    caddyfile = file("${path.module}/server/Caddyfile")
  })
  user_data_replace_on_change = true

  # t3 defaults to "unlimited" CPU bursting, which can bill extra $$$ under sustained load.
  # "standard" slows the CPU instead of charging more.
  credit_specification {
    cpu_credits = "standard"
  }

  # Require IMDSv2 to protect the server's internal AWS metadata from a common class of attacks
  metadata_options {
    http_tokens = "required"
  }

  root_block_device {
    volume_type = "gp3"
    volume_size = 8
    encrypted   = true
  }

  # most_recent finds a new AMI whenever Ubuntu publishes one.
  # Otherwise every new AMI would make Terraform destroy / rebuild the server.
  lifecycle {
    ignore_changes = [ami]
  }

  tags = {
    Name = "website"
  }
}

# A fixed public IP that survives stops and starts so DNS can point at it
resource "aws_eip" "website" {
  instance = aws_instance.website.id
  domain   = "vpc"

  tags = {
    Name = "website"
  }
}

output "public_ip" {
  value = aws_eip.website.public_ip
}

output "ssh_command" {
  value = "ssh -i ~/.ssh/website ubuntu@${aws_eip.website.public_ip}"
}