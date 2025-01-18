import React, { useState } from "react";
import { DateRangePicker } from "react-date-range";
import "react-date-range/dist/styles.css"; // Main CSS file
import "react-date-range/dist/theme/default.css"; // Theme CSS file


// Import locale data
import { enUS } from "date-fns/locale";


const Report = () => {
  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);


  const handleSelect = (ranges) => {
    const selectedRange = ranges.selection;
    setDateRange([selectedRange]);


    // Create the taskDuration payload
    const taskDuration = {
      startDate: selectedRange.startDate.toISOString(), // Convert to ISO string
      endDate: selectedRange.endDate.toISOString(), // Convert to ISO string
    };


    console.log("Task Duration Payload:", taskDuration);


    // You can now send this payload to an API or use it elsewhere
    // For example:
    // fetch('/api/task-duration', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(taskDuration),
    // });
  };


  return (
    <div>
      <h2>Select Date Range</h2>
      <DateRangePicker
        ranges={dateRange}
        onChange={handleSelect}
        locale={enUS} // Add the locale here
        moveRangeOnFirstSelection={false}
      />
      <div>
        <h3>Selected Dates:</h3>
        <p>
          Start Date: {dateRange[0].startDate.toDateString()} <br />
          End Date: {dateRange[0].endDate.toDateString()}
        </p>
      </div>
    </div>
  );
};


export default Report;
