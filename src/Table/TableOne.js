import React from "react";
import {
  useTable,
  useSortBy,
  usePagination,
  useGlobalFilter,
} from "react-table";
import { FaEdit, FaTrashAlt, FaWpforms } from "react-icons/fa";
import "./table.css";
import { TextField, InputAdornment } from "@mui/material";
import { FaSearch } from "react-icons/fa";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { TiArrowUnsorted } from "react-icons/ti";
import { FaSortDown, FaSortUp } from "react-icons/fa6";
import { GiProgression } from "react-icons/gi";
import { MdOutlineLockReset } from "react-icons/md";

const GlobalFilter = ({ globalFilter, setGlobalFilter }) => {
  return (
    <TextField
      variant="outlined"
      placeholder="Filter..."
      value={globalFilter || ""}
      onChange={(e) => setGlobalFilter(e.target.value || undefined)}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FaSearch />
          </InputAdornment>
        ),
      }}
      style={{ marginLeft: "-80%", marginBottom: "1vh", width: "200px" }}
    />
  );
};

const TableOne = ({
  columns,
  data,
  handleDelete,
  handleEdit,
  handleProgress,
  isTaskProgress,
  isResetPassword,
  handleResetPassword,
  isEditAction,
  isDeleteAction
}) => {
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    prepareRow,
    canPreviousPage,
    canNextPage,
    pageOptions,
    state: { pageIndex, pageSize, globalFilter },
    nextPage,
    previousPage,
    setPageSize,
    setGlobalFilter,
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 5 },
    },
    useGlobalFilter, // Enable global filtering
    useSortBy, // Enable sorting
    usePagination // Enable pagination
  );

  return (
    <div>
      {/* Global Filter */}
      <div className="global-filter-container">
        <GlobalFilter
          globalFilter={globalFilter}
          setGlobalFilter={setGlobalFilter}
        />
      </div>

      <div className="table-container">
        <table {...getTableProps()} className="table">
          <thead>
            {headerGroups.map((headerGroup) => (
              <tr
                {...headerGroup.getHeaderGroupProps()}
                className="table-header-row"
              >
                {headerGroup.headers.map((column) => (
                  <th
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                    className="table-header"
                  >
                    {column.render("Header")}
                    <span
                      style={{ position: "relative", left: "3px", top: "2px" }}
                    >
                      {column.isSorted ? (
                        column.isSortedDesc ? (
                          <FaSortDown />
                        ) : (
                          <FaSortUp />
                        )
                      ) : (
                        <TiArrowUnsorted />
                      )}
                    </span>
                  </th>
                ))}
                <th className="table-header">Actions</th>
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()}>
            {page.map((row) => {
              prepareRow(row);
              return (
                <tr {...row.getRowProps()} className="table-row">
                  {row.cells.map((cell) => (
                    <td {...cell.getCellProps()} className="table-cell">
                      {cell.render("Cell")}
                    </td>
                  ))}
                  <td className="table-cell">
                    {/* Action buttons column */}
                    <div className="tablebutton">
                    {isEditAction && (
                        <button
                          className="btn-edit"
                          onClick={() => handleEdit(row.original)} // Call handleEditAction with row data
                        >
                          <FaEdit /> {/* Edit Icon */}
                        </button>
                      )}
                       {isDeleteAction && (
                        <button
                          className="btn-delete"
                          onClick={() => handleDelete(row.original)} // Call handleDeleteAction with row data
                        >
                          <FaEdit /> {/* Edit Icon */}
                        </button>
                      )}
                      {isTaskProgress && (
                        <button
                          className="btn-progress"
                          onClick={() => handleProgress(row.original)} // Call handleProgress with row data
                        >
                          <GiProgression /> {/* Progress Icon */}
                        </button>
                      )}
                      {isResetPassword && (
                        <button
                          className="btn-resetpassword"
                          onClick={() => handleResetPassword(row.original)} // Call handleProgress with row data
                        >
                          <MdOutlineLockReset /> {/* ResetPassword Icon */}
                        </button>
                      )}
                      <button
                        className="btn-edit"
                        onClick={() => handleEdit(row.original)}
                      >
                        <FaEdit />
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(row.original)}
                      >
                        <FaTrashAlt />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="pagination-main">
        <div className="pagination">
          <button
            onClick={() => previousPage()}
            disabled={!canPreviousPage}
            style={{
              border: "1px solid #ccc",
              padding: "5px 10px",
              borderRadius: "4px",
              marginRight: "10px",
              background: "white",
              cursor: !canPreviousPage ? "not-allowed" : "pointer",
            }}
          >
            <FaArrowLeft />
          </button>
          <span>
            Page{" "}
            <strong>
              {pageIndex + 1} of {pageOptions.length}
            </strong>
          </span>
          <button
            onClick={() => nextPage()}
            disabled={!canNextPage}
            style={{
              border: "1px solid #ccc",
              padding: "5px 10px",
              borderRadius: "4px",
              marginLeft: "10px",
              background: "white",
              cursor: !canNextPage ? "not-allowed" : "pointer",
            }}
          >
            <FaArrowRight />
          </button>
        </div>
        <div className="pagination-show-page">
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            style={{justifySelf:"end"}}
          >
            {[5, 10, 15, 20, 25, 30, 35, 40, 45, 50].map((size) => (
              <option key={size} value={size}>
                Show {size}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default TableOne;
