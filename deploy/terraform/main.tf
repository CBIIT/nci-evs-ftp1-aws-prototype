
module "lambda-evs-download-api" {
  source              = "../tf-lib/modules/lambda"
  env                 = var.env
  must-be-role-prefix = local.power-user-prefix
  must-be-policy-arn  = local.policy-boundary-arn
  tags                = local.resource_tags
  region              = "us-east-1"
  app                 = "edis"
  lambda-name         = "evs-download-api"
  file-name           = abspath("../built-artifacts/lambda-evs-download-api/out/lambda-evs-download-api.zip")
  lambda-description  = "Lambda function contains EVS Download REST APIs implementation."
  lambda-env-variables = tomap({
    LOG_LEVEL = "debug"
    BUCKET_NAME = "${var.bucket}"
  })
  lambda-managed-policies        = { for idx, val in local.lambda_evs_download_api_role_policies: idx => val }
  create_api_gateway_integration = true
  api_gateway_rest_api_id        = module.api-gateway-evs-download.rest_api_id
  lambda_timeout = 900
  max-retry = 1
  nodejs-version = "nodejs24.x"
}

module "lambda-evs-download-cor-api" {
  source              = "../tf-lib/modules/lambda"
  env                 = var.env
  must-be-role-prefix = local.power-user-prefix
  must-be-policy-arn  = local.policy-boundary-arn
  tags                = local.resource_tags
  region              = "us-east-1"
  app                 = "edis"
  lambda-name         = "evs-download-cor-api"
  file-name           = abspath("../built-artifacts/lambda-evs-download-api/out/lambda-evs-download-api.zip")
  lambda-description  = "Lambda function contains EVS Download REST APIs implementation."
  lambda-env-variables = tomap({
    LOG_LEVEL = "debug"
    BUCKET_NAME = "${var.bucket}"
    CORS = "true"
  })
  lambda-managed-policies        = { for idx, val in local.lambda_evs_download_api_role_policies: idx => val }
  create_api_gateway_integration = true
  api_gateway_rest_api_id        = module.api-gateway-evs-cor-download.rest_api_id
  lambda_timeout = 900
  max-retry = 1
  nodejs-version = "nodejs24.x"
}

module "api-gateway-evs-cor-download" {
  source              = "../tf-lib/modules/api-gateway"
  env                 = var.env
  must-be-role-prefix = local.power-user-prefix
  must-be-policy-arn  = local.policy-boundary-arn
  app                 = "edis"
  app-description     = "Enterprise Data & Integration Services Web Services for EVS download"
  api-swagger         = data.template_file.api_evs-download-cor-swagger.rendered
  api-gateway-name    = "evs-download-cor"
  tags                = local.resource_tags
}
