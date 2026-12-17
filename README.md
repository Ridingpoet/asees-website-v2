# Asees Website V2

Static website package for GitHub and Vercel. No build step or package installation is required.

## Preview locally

From this directory run:

```sh
python3 -m http.server 4173
```

Open <http://localhost:4173>.

## Deploy to a separate Vercel project

1. Create a new GitHub repository and upload the contents of this directory to its root.
2. Import that repository into a new Vercel project.
3. Select the **Other** framework preset.
4. Leave the build command empty and set the output directory to `.`.
5. Test the generated preview URL before changing any production domain assignment.

This package does not change DNS or the existing Inference Tech deployment. Do not assign `asees.si` to this project until the preview, privacy, security and release checks are approved.

## Inference Tech status and limitations

Inference Tech is prominently featured on the homepage, in the main navigation, in Build, and on its dedicated page at `pages/inference-tech.html`. The public walkthrough uses authored synthetic examples only. It does not execute the tokenizer, AML rules, database, API or Isolation Forest model, and it does not transmit or store visitor inputs.

The earlier standalone Inference Tech page contained Formspree enquiry submission and benchmark statements. The external form has deliberately not been migrated. Benchmark figures have also been omitted pending verification against reproducible test logs and documented hardware, dataset and measurement conditions. No production readiness, certification, regulatory approval, detection-rate guarantee or customer outcome is claimed.

## Before public launch

- Verify the production domain, Vercel configuration, HTTPS, headers, redirects and rollback procedure.
- Review privacy disclosures against the actual hosting, server logging, font delivery and any analytics configuration. The existing stylesheet requests fonts from Google Fonts.
- Confirm the legal operator/contact details and an approved enquiry route before inviting customer submissions. The Contact page remains a non-submitting preview.
- Review all product claims against the actual implementation and evidence.
- Run browser-based desktop and mobile QA against the deployed preview.

## Package scope

This is a static marketing website. It contains no product backend, authentication, customer data store, live fraud detection service, payment processing or working enquiry delivery. The `qa/` working records and screenshots from the source archive are intentionally excluded from this deployment ZIP.
