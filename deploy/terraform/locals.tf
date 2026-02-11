locals {

  api_gateway_resource_policy = <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": "*",
      "Action": "execute-api:Invoke",
      "Resource": "execute-api:*"
    },
    {
      "Effect": "Deny",
      "Principal": "*",
      "Action": "execute-api:Invoke",
      "Resource": "execute-api:/*",
      "Condition": {
        "NotIpAddress": {
          "aws:SourceIp": [
            "128.231.0.0/16",
            "156.40.0.0/16",
            "52.115.248.9",
            "149.96.193.8/29",
            "149.96.192.8/29",
            "149.96.193.8/29"
          ]
        }
      }
    }
  ]
}
EOF

  lambda_evs_download_api_role_policies = [
    "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole",
    "arn:aws:iam::aws:policy/AmazonS3ReadOnlyAccess",
    "arn:aws:iam::aws:policy/AWSXRayDaemonWriteAccess"
  ]

  power-user-prefix = "power-user-edis"
  policy-boundary-arn = "arn:aws:iam::${data.aws_caller_identity._.account_id}:policy/PermissionBoundary_PowerUser"

  resource_tags = {
    EnvironmentTier = upper(var.env),
    ApplicationName = "Enterprise Administrative Data and Integration Services",
    Project = "EADIS",
    Backup = (var.env == "prod") ? "prod" : "nonprod",
    ResourceName = "NCI-EADIS-${var.env}",
    CreateDate = formatdate("MM/DD/YYYY", timestamp()),
    CreatedBy = var.email,
    #    ResourceFunction = "",
    Runtime = "24/7"
  }
}

# -----------------------------------------------------------------------------
# Data: aws_caller_identity gets data from current AWS account
# -----------------------------------------------------------------------------
data "aws_caller_identity" "_" {}

data "template_file" "api_evs-download-swagger" {
  template = file("resources/tf-swagger-evs-download-v3.yaml")

  vars = {
    lambda_invoke_arn   = module.lambda-evs-download-api.invoke_arn
  }
}

data "template_file" "api_evs-download-cor-swagger" {
  template = file("resources/tf-swagger-evs-download-cor-v3.yaml")

  vars = {
    lambda_invoke_arn   = module.lambda-evs-download-cor-api.invoke_arn
  }
}

data "aws_iam_policy_document" "assume_role_api_gateway_service" {
  statement {
    sid     = ""
    effect  = "Allow"
    actions = ["sts:AssumeRole"]
    principals {
      type        = "Service"
      identifiers = ["apigateway.amazonaws.com"]
    }
  }
}

