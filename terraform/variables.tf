variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "ap-southeast-2"
}

variable "instance_type" {
  description = "EC2 instance type (free plan: t3.micro or t3.small)"
  type        = string
  default     = "t3.small"
}

variable "public_key" {
  description = "SSH public key used by Ansible to log in as ubuntu"
  type        = string
}

variable "ssh_cidr" {
  description = "CIDR allowed to SSH to the server"
  type        = string
  default     = "0.0.0.0/0"
}

variable "name_prefix" {
  description = "Prefix for AWS resource names"
  type        = string
  default     = "inventory-ims"
}
