import ReactTable from "@/components/shared/react-table/ReactTable";
import SpkBadge from "@/shared/@spk-reusable-components/reusable-uielements/spk-badge";
import SpkButton from "@/shared/@spk-reusable-components/reusable-uielements/spk-button";
import SpkTooltips from "@/shared/@spk-reusable-components/reusable-uielements/spk-tooltips";
import { createColumnHelper } from "@tanstack/react-table";
import Link from "next/link";
import { Button } from "react-bootstrap";
import Swal from "sweetalert2";

const AllSupportList = () => {
  const riskColorMap = {
    low: "success",
    moderate: "warning",
    high: "primary3",
    severe: "danger",
    extreme: "primary2",
  };
  const statusColorMap = {
    open: "success",
    inprogress: "warning",
    closed: "danger",
  };

  const supportData = [
    {
      id: 1,
      subject: "User unable to login",
      priority: "high",
      status: "open",
      type: "query",
      risk: "severe",
      user: { firstName: "Mark", lastName: "Ruffalo", profileImage: null },
    },
    {
      id: 2,
      subject: "Penetration test required",
      priority: "medium",
      status: "inprogress",
      type: "issue",
      risk: "moderate",
      user: { firstName: "Chris", lastName: "Evans", profileImage: null },
    },
    {
      id: 3,
      subject: "API gateway slow",
      priority: "high",
      status: "open",
      type: "bug",
      risk: "high",
      user: { firstName: "Robert", lastName: "Downey Jr", profileImage: null },
    },
    {
      id: 4,
      subject: "Backup job failed",
      priority: "high",
      status: "inprogress",
      type: "maintenance",
      risk: "severe",
      user: { firstName: "Chris", lastName: "Hemsworth", profileImage: null },
    },
    {
      id: 5,
      subject: "Create read-only role",
      priority: "low",
      status: "open",
      type: "task",
      risk: "low",
      user: {
        firstName: "Scarlett",
        lastName: "Johansson",
        profileImage: null,
      },
    },
    {
      id: 6,
      subject: "App onboarding in monitoring tool",
      priority: "low",
      status: "open",
      type: "feature",
      risk: "low",
      user: { firstName: "Tom", lastName: "Holland", profileImage: null },
    },
    {
      id: 7,
      subject: "SSO not working",
      priority: "high",
      status: "open",
      type: "bug",
      risk: "severe",
      user: { firstName: "Chris", lastName: "Evans", profileImage: null },
    },
    {
      id: 8,
      subject: "Webhook update required",
      priority: "medium",
      status: "closed",
      type: "task",
      risk: "moderate",
      user: { firstName: "Jon", lastName: "Favreau", profileImage: null },
    },
    {
      id: 9,
      subject: "New VPN access request",
      priority: "medium",
      status: "open",
      type: "request",
      risk: "low",
      user: {
        firstName: "Scarlett",
        lastName: "Johansson",
        profileImage: null,
      },
    },
    {
      id: 10,
      subject: "DB index optimization",
      priority: "low",
      status: "inprogress",
      type: "maintenance",
      risk: "low",
      user: { firstName: "Dave", lastName: "Bautista", profileImage: null },
    },
    {
      id: 11,
      subject: "CPU threshold alert required",
      priority: "medium",
      status: "open",
      type: "task",
      risk: "moderate",
      user: { firstName: "Jeremy", lastName: "Renner", profileImage: null },
    },
    {
      id: 12,
      subject: "Access not provisioned",
      priority: "high",
      status: "open",
      type: "issue",
      risk: "severe",
      user: { firstName: "Karen", lastName: "Gillan", profileImage: null },
    },
    {
      id: 13,
      subject: "License renewal pending",
      priority: "low",
      status: "open",
      type: "reminder",
      risk: "low",
      user: { firstName: "Chadwick", lastName: "Boseman", profileImage: null },
    },
    {
      id: 14,
      subject: "New mail security rule",
      priority: "medium",
      status: "open",
      type: "task",
      risk: "moderate",
      user: { firstName: "Natalie", lastName: "Portman", profileImage: null },
    },
    {
      id: 15,
      subject: "Failed login pattern detected",
      priority: "medium",
      status: "inprogress",
      type: "security",
      risk: "high",
      user: { firstName: "Chris", lastName: "Pratt", profileImage: null },
    },
    {
      id: 16,
      subject: "Incident closure verification",
      priority: "low",
      status: "closed",
      type: "audit",
      risk: "low",
      user: { firstName: "Don", lastName: "Cheadle", profileImage: null },
    },
    {
      id: 17,
      subject: "Certificate renewal required",
      priority: "high",
      status: "closed",
      type: "security",
      risk: "high",
      user: {
        firstName: "Benedict",
        lastName: "Cumberbatch",
        profileImage: null,
      },
    },
    {
      id: 18,
      subject: "Internal phishing test",
      priority: "medium",
      status: "closed",
      type: "training",
      risk: "moderate",
      user: { firstName: "Paul", lastName: "Rudd", profileImage: null },
    },
    {
      id: 19,
      subject: "Network topology update",
      priority: "low",
      status: "closed",
      type: "task",
      risk: "low",
      user: { firstName: "Brie", lastName: "Larson", profileImage: null },
    },
    {
      id: 20,
      subject: "IAM workflow improvement",
      priority: "medium",
      status: "inprogress",
      type: "feature",
      risk: "high",
      user: { firstName: "Anthony", lastName: "Mackie", profileImage: null },
    },
  ];

  const handleDeleteRow = async (asset) => {
    const result = await Swal.fire({
      title: `Are you sure you want to delete this support item "?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6c757d",
    });
    if (result.isConfirmed) {
      try {
        Swal.fire("Deleted!", "The support item has been removed.", "success");
      }
      catch (error) {
        Swal.fire("Error", "Failed to delete the support item.", "error");
      }
    }
  };

  const columnHelper = createColumnHelper();

  const columns = [
    columnHelper.accessor("sno", {
      header: "S.No",
      cell: (info) => (
        <p className="fs-13 mb-0 fw-semibold">{info.row.index + 1}</p>
      ),
    }),

    columnHelper.accessor("subject", {
      header: "Subject",
      cell: (info) => (
        <p className="fs-13 mb-0 ">{info.getValue()}</p>
      ),
    }),

    columnHelper.accessor("type", {
      header: "Type",
      cell: (info) => (
        <p className="fs-13 mb-0 ">{info.getValue()}</p>
      ),
    }),

    columnHelper.accessor("priority", {
      header: "Priority",
      cell: (info) => (
        <p className="fs-13 mb-0 ">{info.getValue()}</p>
      ),
    }),


    columnHelper.accessor("status", {
      header: "Status",
      cell: (info) => {
        const status = info.getValue()?.toLowerCase();
        const color = statusColorMap[status] || "primary";

        const statusLabel =
          status === "inprogress" ? "IN PROGRESS" : status?.toUpperCase();

        return (
          <SpkBadge
            variant={color}
            Customclass={`bg-${color}-transparent text-${color} fs-11 fw-semibold`}
          >
            {statusLabel}
          </SpkBadge>
        );
      },
    }),

    columnHelper.accessor(
      (row) => {
        const u = row.user;
        if (!u) return "";
        return `${u.firstName || ""} ${u.lastName || ""}`.trim();
      },
      {
        id: "user",
        header: "User",
        cell: (info) => <p className="fs-13 mb-0">{info.getValue()}</p>,
      }
    ),


    columnHelper.accessor("action", {
      header: () => "Action",
      cell: (info) => {
        const asset = info.row.original;
        return (
          <div className="btn-list">
            {/* VIEW */}
            <SpkTooltips placement="top" title="View">
              <Link href={`/support/${asset?.id}`}>
                <SpkButton
                  Buttonvariant="secondary-light"
                  Size="sm"
                  Customclass="btn-icon rounded-pill"
                >
                  <i className="ri-eye-line"></i>
                </SpkButton>
              </Link>
            </SpkTooltips>

            {/* UPDATE */}
            <SpkTooltips placement="top" title="Update">
              <Link href={`/support/${asset?.id}/edit`}>
                <SpkButton
                  Buttonvariant="info-light"
                  Size="sm"
                  Customclass="btn-icon rounded-pill"
                >
                  <i className="ri-edit-line"></i>
                </SpkButton>
              </Link>
            </SpkTooltips>

            {/* DELETE */}
            <SpkTooltips placement="top" title="Delete">
              <SpkButton
                Buttonvariant="danger-light"
                Size="sm"
                Customclass="btn-icon rounded-pill"
                onClick={() => handleDeleteRow(asset)}
              >
                <i className="ri-delete-bin-line"></i>
              </SpkButton>
            </SpkTooltips>
          </div>
        );
      },
    }),
  ];

  const tableAction = (
    <Link href="/support/create">
      <Button size="sm" variant="primary">
        <i className="ri-add-line me-1"></i> Add New
      </Button>
    </Link>
  );

  return (
    <ReactTable
      title="Support List"
      data={supportData}
      columns={columns}
      tableAction={tableAction}
    />
  );
};

export default AllSupportList;
