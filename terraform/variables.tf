variable "name_prefix" { type = string }
variable "aws_region" { type = string }
variable "auth0_domain" { type = string }
variable "auth0_client_id" { type = string }
variable "auth0_client_secret" { type = string }
variable "callback_urls" { type = list(string) }
variable "logout_urls" { type = list(string) }
variable "cognito_domain_prefix" { type = string }
