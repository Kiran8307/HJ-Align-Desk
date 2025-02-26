// Import necessary dependencies
import React from "react"; // React library for building UI components
import { useTable } from "react-table"; // Hook from react-table to manage table logic
import { FaEdit, FaTrashAlt } from "react-icons/fa"; // Import edit and delete icons
import "./../Table/table.css"; // Import external CSS for styling
import { GiProgression } from "react-icons/gi";

// TableOne Component - A reusable table component with edit and delete functionality
const TableOne = ({
  columns,
  data = [],
  handleDelete,
  handleEdit,
  handleProgress,
  isTaskProgress,
}) => {
  // Destructure functions from useTable hook to manage table behavior
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({
      columns, // Table column structure
      data, // Table data
    });

  return (
    <div className="table-container">
      {" "}
      {/* Wrapper div for styling */}
      <table {...getTableProps()} className="table">
        {" "}
        {/* Apply table props */}
        <thead>
          {headerGroups.map(
            (
              headerGroup // Loop through header groups
            ) => (
              <tr
                {...headerGroup.getHeaderGroupProps()}
                className="table-header-row"
              >
                {headerGroup.headers.map(
                  (
                    column // Loop through each column header
                  ) => (
                    <th {...column.getHeaderProps()} className="table-header">
                      {column.render("Header")} {/* Render column title */}
                    </th>
                  )
                )}
                <th className="table-header">Actions</th>{" "}
                {/* Extra column for action buttons */}
              </tr>
            )
          )}
        </thead>
        <tbody {...getTableBodyProps()}>
          {" "}
          {/* Apply tbody props */}
          {rows.map((row) => {
            // Loop through each row
            prepareRow(row); // Prepare the row before rendering
            return (
              <tr {...row.getRowProps()} className="table-row">
                {row.cells.map(
                  (
                    cell // Loop through each cell in the row
                  ) => (
                    <td {...cell.getCellProps()} className="table-cell">
                      {cell.render("Cell")} {/* Render cell data */}
                    </td>
                  )
                )}
                <td className="table-cell">
                  {" "}
                  {/* Action buttons column */}
                  <div className="tablebutton">
                    {isTaskProgress && (
                      <button
                        className="btn-progress"
                        onClick={() => handleProgress(row.original)} // Call handleProgress with row data
                      >
                        <GiProgression /> {/* Progress Icon */}
                      </button>
                    )}

                    {/* Edit Button */}
                    <button
                      className="btn-edit"
                      onClick={() => handleEdit(row.original)} // Call handleEdit with row data
                    >
                      <FaEdit /> {/* Edit Icon */}
                    </button>
                    {/* Delete Button */}
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(row.original)} // Call handleDelete with row data
                    >
                      <FaTrashAlt /> {/* Delete Icon */}
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TableOne; // Export the TableOne component for use in other files
