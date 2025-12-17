terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws     = { source = "hashicorp/aws", version = ">= 5.0" }
    azuread = { source = "hashicorp/azuread", version = ">= 2.47" }
    auth0   = { source = "auth0/auth0", version = ">= 1.7" }
  }
}

provider "aws" {
  region = var.aws_region
}

provider "azuread" {
}

provider "auth0" {
  domain        = var.auth0_domain
  client_id     = var.auth0_client_id
  client_secret = var.auth0_client_secret
}

module "cognito" {
  source                 = "./modules/aws-cognito"
  name_prefix            = var.name_prefix
  callback_urls          = var.callback_urls
  logout_urls            = var.logout_urls
  domain_prefix          = var.cognito_domain_prefix
}

module "azure_ad" {
  source      = "./modules/azure-ad"
  name_prefix = var.name_prefix
  callback_urls = var.callback_urls
}

module "auth0" {
  source      = "./modules/auth0"
  name_prefix = var.name_prefix
  callback_urls = var.callback_urls
  auth0_domain = var.auth0_domain
}
