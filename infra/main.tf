terraform {
    # Store state / run in this HCP Terraform (cloud) workspace
    cloud {
        organization = "elprior"

        workspaces {
            name = "website-prod"
        }
    }

    # Terraform providers = plugins to talk to Platform's API. Using any 6.x version
    required_providers {
      aws = {
        source = "hashicorp/aws"
        version = "~> 6.0"
      }
    }
}

provider "aws" {
    region = "eu-west-2"
}
    