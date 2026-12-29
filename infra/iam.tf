resource "aws_iam_role" "website_server" {
  name = "website-server"

  # Trust policy so only the EC2 service can assume the role
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "ec2.amazonaws.com" }
      Action    = "sts:AssumeRole"
    }]
  })
}

# Minimum AWS managed policy the SSM agent needs
resource "aws_iam_role_policy_attachment" "website_ssm" {
  role       = aws_iam_role.website_server.name
  policy_arn = "arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore"
}

# Instance profile as EC2 can't assume a role directly
resource "aws_iam_instance_profile" "website" {
  name = "website-server"
  role = aws_iam_role.website_server.name
}

# Trust GitHub Actions login tokens 
resource "aws_iam_openid_connect_provider" "github" {
    url = "https://token.actions.githubusercontent.com"
    client_id_list = ["sts.amazonaws.com"]
}

# Role for deploy job
resource "aws_iam_role" "github_deploy" {
    name = "github-deploy-website"

    # Only workflows run from main can assume
    assume_role_policy = jsonencode({
            Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Federated = aws_iam_openid_connect_provider.github.arn }
      Action    = "sts:AssumeRoleWithWebIdentity"
      Condition = {
        StringEquals = {
          "token.actions.githubusercontent.com:aud" = "sts.amazonaws.com"
          "token.actions.githubusercontent.com:sub" = "repo:elprior75@276053234/website@1508462771:ref:refs/heads/main"
        }
      }
    }]
    })
}

# What the role is allowed to do
resource "aws_iam_role_policy" "github_deploy" {
  name = "send-deploy-command"
  role = aws_iam_role.github_deploy.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        # Run a shell script only on this server
        Effect = "Allow"
        Action = "ssm:SendCommand"
        Resource = [
          aws_instance.website.arn,
          "arn:aws:ssm:eu-west-2::document/AWS-RunShellScript"
        ]
      },
      {
        # Read back the result. This action can't be limited to one resource, hence *
        Effect   = "Allow"
        Action   = "ssm:GetCommandInvocation"
        Resource = "*"
      }
    ]
  })
}

output "github_deploy_role_arn" {
  value = aws_iam_role.github_deploy.arn
}