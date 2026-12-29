variable "ssh_public_key" {
  description = "Public half of the SSH key for logging in"
  type        = string
}

variable "ssh_allowed_cidr" {
  description = "Only this IP range may SSH in"
  type        = string
}