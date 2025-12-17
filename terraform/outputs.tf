output "cognito_issuer" { value = module.cognito.issuer }
output "cognito_client_id" { value = module.cognito.client_id }
output "cognito_client_secret" { value = module.cognito.client_secret, sensitive = true }
output "cognito_hosted_ui_domain" { value = module.cognito.hosted_ui_domain }

output "azure_ad_client_id" { value = module.azure_ad.app_id }
output "azure_ad_client_secret" { value = module.azure_ad.client_secret, sensitive = true }

output "auth0_issuer" { value = module.auth0.issuer }
output "auth0_client_id" { value = module.auth0.client_id }
output "auth0_client_secret" { value = module.auth0.client_secret, sensitive = true }
