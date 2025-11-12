import React, { useEffect, useState } from "react";
import "./index.css";

const Pagination = () => {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await fetch(
          "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json"
        );
        const responseData = await response.json();
        setData(responseData);
      } catch (error) {
        console.error("failed to fetch data", error);
      }
    };
    getData();
  }, []);

  let max_pageLimit = 10;

  let indexOfLastItem = currentPage * max_pageLimit;
  let indexOfFirstItem = indexOfLastItem - max_pageLimit;

  let currentItems = data.slice(indexOfFirstItem, indexOfLastItem);

  const handleChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div>
      <h1>Employee Data Table</h1>
      <div className="Table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((dataTable) => {
              return (
                <tr>
                  <td>{dataTable.id}</td>
                  <td>{dataTable.name}</td>
                  <td>{dataTable.email}</td>
                  <td>{dataTable.role}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <footer>
        <button
          onClick={() => handleChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <button>{currentPage}</button>
        <button
          onClick={() => handleChange(currentPage + 1)}
          disabled={currentPage === Math.ceil(data.length / max_pageLimit)}
        >
          Next
        </button>
      </footer>
    </div>
  );
};

export default Pagination;
