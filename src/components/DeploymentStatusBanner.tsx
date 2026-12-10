import React, { useEffect, useState } from "react";
import { buildDeploymentLogsHref } from "../routes/deploymentLinks";

type DeploymentState = {
  readonly id: string;
  readonly status: "healthy" | "degraded" | "deploying";
  readonly label: string;
  readonly pendingCount: number;
  readonly updatedLabel: string;
};

type Props = {
  readonly orgSlug: string;
  readonly envId: string;
  readonly canDeploy: boolean;
  readonly onDeploy: () => void;
};

function StatusGlyph({ status }: { readonly status: DeploymentState["status"] }) {
  return <span aria-hidden data-status={status} className="size-3.5 rounded-full" />;
}

export function DeploymentStatusBanner({ orgSlug, envId, canDeploy, onDeploy }: Props) {
  const [state, setState] = useState<DeploymentState | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/deployments/status?env=${encodeURIComponent(envId)}`)
      .then((res) => res.json())
      .then((data: DeploymentState) => {
        setState(data);
        setLoading(false);
      });
  }, [envId]);

  if (loading || !state) {
    return (
      <div className="deployment-banner-card">
        <div className="deployment-banner-inner">Loading deployments...</div>
      </div>
    );
  }

  const logsHref = buildDeploymentLogsHref(orgSlug, state.id);

  return (
    <section className="deployment-banner-card">
      <div className="deployment-banner-inner">
        <span className="inline-flex items-center">
          <StatusGlyph status={state.status} />
          <span>{state.label}</span>
        </span>
        <div className="deployment-meta-row">
          <a href={logsHref}>View logs</a>
          <span>{state.updatedLabel}</span>
          <button
            disabled={!canDeploy}
            onClick={onDeploy}
            style={{
              background: "#2563eb",
              color: "#ffffff",
              borderRadius: "9px",
              padding: "6px 12px",
              border: "none",
            }}
            type="button"
          >
            Deploy ({state.pendingCount})
          </button>
        </div>
      </div>
    </section>
  );
}
