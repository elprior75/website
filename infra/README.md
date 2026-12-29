# Infra etc!

Welcome to the infrastructure bits n bobs. This is how the site is browsable at https://elprior.dev/

## At a glance

```
push to main -> GitHub Actions -> GHCR (ghcr.io/elprior75/website:sha-xxxxxxx / :latest)
                                        │
visitor -HTTPS-> EC2 t3.micro (Elastic IP) ─ Docker Compose: Caddy -> website (nginx)

infra/*.tf -> HCP Terraform -OIDC-> AWS (eu-west-2)
```

- Went with AWS & HCP Terraform as these are what I know best (+ easy to keep cheap). HCP gives remote state with locking, remote runs + variables kept out of git. Structured as a monorepo so app, CI and infra are viewable together.
- Provisioned a fixed address with an Elastic IP so DNS survives server replacements.
- `server/user_data.sh.tftpl` runs on first boot & installs Docker and Compose, writes `compose.yaml` and the `Caddyfile` to `/opt/website`, and starts the containers so no SSH needed. `user_data_replace_on_change = true` rebuilds the server on any change so it doesn't drift & can always be recreated from this folder.
- Automatic Let's Encrypt HTTPS with Caddy as `.dev` is HSTS-preloaded (HTTPS only)

## Storage

The 8 GB gp3 root disk (OS, images, certs) is encrypted and replaced with the server.

## Security

- SSH is key-only from my home IP only (set in HCP)
- Only 80/443 open. The website container isn't published & only Caddy reaches it
- No static credentials! HCP gets temporary AWS creds per run via OIDC, and the role trusts only my workspace
- IMDSv2 required to block SSRF credential theft
- Encrypted disk, HTTPS everywhere

## What I set up by hand

First-time setup before Terraform could do anything:
- OIDC provider for `app.terraform.io` + IAM role `hcp-terraform-website` *(need to import)*
- A / CNAME records in registrar
- HCP workspace variables (provider auth, role ARN, SSH key, CIDR)
- GHCR package set to public
- AWS budget alarms so I don't rack up a big bill! *(need to import)*

## Runbook

```bash
terraform plan && terraform apply     # from infra/
terraform output ssh_command    # grab the ssh command

# on the server
docker ps   # check website & caddy are running
docker logs website-caddy-1     # check the cert has been generated ok
cd /opt/website && docker compose pull && docker compose up -d   # manual deploy
```

- SSH times out: home IP changed. Update `ssh_allowed_cidr` in HCP and apply
- Host key warning after a rebuild: `ssh-keygen -R <elastic-ip>`
- Avoid repeated rebuilds: Let's Encrypt allows ~5 duplicate certs a week

## To do next

- Auto-deploy via GitHub Actions + AWS Systems Manager (OIDC, no SSH)
- Import the hand-made IAM / budget resources
- Persistent storage for the gallery
- Switch to ARM `t4g` + multi-arch images
