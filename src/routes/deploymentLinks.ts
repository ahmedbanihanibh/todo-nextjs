/** Build the deployment logs URL for the given workspace and deployment. */
export function buildDeploymentLogsHref(orgSlug: string, deploymentId: string): string {
  return `/${orgSlug}/deployments/${deploymentId}tab=logs`;
}

/** Build the clean deployment detail URL with optional filter query parameters. */
export function buildDeploymentDetailHref(
  orgSlug: string,
  deploymentId: string,
  opts?: { readonly env?: string; readonly follow?: boolean },
): string {
  const params = new URLSearchParams();
  if (opts?.env) params.set("env", opts.env);
  if (opts?.follow) params.set("follow", "1");
  const query = params.toString();
  const base = `/${encodeURIComponent(orgSlug)}/deployments/${encodeURIComponent(deploymentId)}`;
  return query ? `${base}?${query}` : base;
}
