"use client";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useState } from "react";
import { Card, Container } from "react-bootstrap";

export default function ReactTable({
  title,
  data,
  columns,
  itemPerPage = 10,
  tableAction,
}) {
  const [globalFilter, setGlobalFilter] = useState("");

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: itemPerPage,
      },
    },
  });

  const rows = table?.getRowModel()?.rows || [];

  return (
    <>
      <Card>
        <Container className="pt-3 pb-2">
          <div className="table-header d-flex justify-content-between align-items-center mb-3">
            <div className="d-flex align-items-center gap-3">
              <div className="d-flex align-items-center gap-2">
                <h5 className="mb-0 fw-medium d-flex align-items-center">
                  {title}
                </h5>
              </div>

              <div className="search">
                <input
                  type="text"
                  placeholder="Search all fields..."
                  value={globalFilter ?? ""}
                  onChange={(e) => setGlobalFilter(e.target.value)}
                  className="form-control"
                />
              </div>
            </div>

            <div className="table-actions">{tableAction}</div>
          </div>

          <div className="table-responsive" style={{ overflowX: "auto" }}>
            <table className="table table-bordered">
              <thead>
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id}>
                    {hg.headers.map((header) => {
                      const colId = header.column.id;
                      const isSortable =
                        colId !== "select" && colId !== "action";

                      return (
                        <th
                          key={header.id}
                          onClick={
                            isSortable
                              ? header.column.getToggleSortingHandler()
                              : undefined
                          }
                          style={{
                            cursor: isSortable ? "pointer" : "default",
                            textTransform: "uppercase",
                            padding: ".5rem .8rem",
                            textAlign: "center",
                          }}
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}

                          {isSortable && (
                            <>
                              {header.column.getIsSorted() === "asc" ? (
                                <i className="ri-sort-asc ms-1"></i>
                              ) : header.column.getIsSorted() === "desc" ? (
                                <i className="ri-sort-desc ms-1"></i>
                              ) : (
                                <i className="ri-arrow-up-down-fill ms-1"></i>
                              )}
                            </>
                          )}
                        </th>
                      );
                    })}
                  </tr>
                ))}
              </thead>

              <tbody>
                {rows.length > 0 ? (
                  rows.map((row) => (
                    <tr key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} style={{ padding: ".6rem .8rem", textAlign: "center" }}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="text-center py-4 text-muted"
                    >
                      <i className="ri-error-warning-line me-2"></i>
                      data not present
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className="d-flex gap-2 align-items-center">
              <p className="fs-14 mb-0">{data?.length} Rows | </p>
              <span className="fs-14 mb-0">
                Page {table.getState().pagination.pageIndex + 1} of{" "}
                {table.getPageCount()}
              </span>
            </div>
            <div className="d-flex gap-3">
              <div>
                <span>
                  Go to page :{" "}
                  <input
                    type="number"
                    min={1}
                    max={table.getPageCount()}
                    defaultValue={table.getState().pagination.pageIndex + 1}
                    onChange={(e) => {
                      const page = e.target.value
                        ? Number(e.target.value) - 1
                        : 0;
                      table.setPageIndex(page);
                    }}
                    className="form-control d-inline-block"
                    style={{
                      width: "50px",
                      padding: "1px 5px",
                      fontSize: ".9rem",
                    }}
                  />
                </span>
              </div>
              <div className="d-flex gap-3">
                <div
                  className={`fs-5 cursor-pointer ${!table.getCanPreviousPage()
                    ? "text-muted pe-none"
                    : "text-dark"
                    }`}
                  onClick={() => table.setPageIndex(0)}
                >
                  <i className="ri-arrow-left-double-line"></i>
                </div>

                <div
                  className={`fs-5 cursor-pointer ${!table.getCanPreviousPage()
                    ? "text-muted pe-none"
                    : "text-dark"
                    }`}
                  onClick={() => table.previousPage()}
                >
                  <i className="ri-arrow-left-s-line"></i>
                </div>

                <div
                  className={`fs-5 cursor-pointer ${!table.getCanNextPage() ? "text-muted pe-none" : "text-dark"
                    }`}
                  onClick={() => table.nextPage()}
                >
                  <i className="ri-arrow-right-s-line"></i>
                </div>

                <div
                  className={`fs-5 cursor-pointer ${!table.getCanNextPage() ? "text-muted pe-none" : "text-dark"
                    }`}
                  onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                >
                  <i className="ri-arrow-right-double-line"></i>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Card>
    </>
  );
}
