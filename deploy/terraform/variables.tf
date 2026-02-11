variable "env" {
  type        = string
  default     = "dev"
  description = "Environment tier"
}

variable "bucket" {
  type = string
  description = "Bucket name to browse"
}

variable "email" {
  type = string
  description = "Email of the user that triggered run"
  default = ""
}