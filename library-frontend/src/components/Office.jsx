import React, { useState, useEffect } from "react";
import axios from "axios";

function Office() {
  const [offices, setOffices] = useState([]);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [officeNumber, setOfficeNumber] = useState("");

  const API = "http://localhost:8081/api/offices";

  useEffect(() => {
    loadOffices();
  }, []);

  
  async function loadOffices() {
    try {
      const response = await axios.get(API + "/all");
      setOffices(response.data);
    } catch (error) {
      console.log(error);
      alert("Could not load offices. Is the backend running?");
    }
  }

  async function saveOffice() {
    if (!name || !officeNumber) {
      alert("Please fill both name and office number");
      return;
    }

    try {
      const response = await axios.post(API + "/save", {
        name: name,
        officeNumber: Number(officeNumber),
      });

      alert(response.data);

      setName("");
      setOfficeNumber("");

      loadOffices();

    } catch (error) {
      console.log("Save error:", error);

      if (error.response) {
        alert(
          typeof error.response.data === "string"
            ? error.response.data
            : JSON.stringify(error.response.data)
        );
      } else {
        alert("Office was not saved");
      }
    }
  }

  async function deleteOffice(officeNumber) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this office?"
    );

    if (!confirmDelete) return;

    try {
      const response = await axios.delete(
        API + "/number/" + officeNumber
      );

      alert(response.data);

      
      await loadOffices();

    } catch (error) {

      console.log("DELETE ERROR:", error);

      if (error.response) {

        console.log("HTTP STATUS:", error.response.status);
        console.log("SERVER RESPONSE:", error.response.data);

        const message = error.response.data;

        if (typeof message === "string") {
          alert(message);
        } else if (message && message.message) {
          alert(message.message);
        } else {
          alert(JSON.stringify(message));
        }

      } else {
        alert("Could not connect to the backend. Check your server.");
      }
    }
  }

  const filteredOffices = offices.filter(function (office) {
    const searchLower = search.toLowerCase();

    const nameMatch =
      office.name &&
      office.name.toLowerCase().includes(searchLower);

    const numberMatch =
      office.officeNumber &&
      String(office.officeNumber).includes(search);

    return nameMatch || numberMatch;
  });

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>

      <h1>Clinic Offices</h1>

      {}
      <div
        style={{
          marginBottom: "30px",
          padding: "15px",
          border: "1px solid #ccc",
        }}
      >
        <h2>Register new office</h2>

        <div style={{ marginBottom: "10px" }}>
          <label>Office Name: </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ marginLeft: "10px", padding: "5px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Office Number: </label>

          <input
            type="number"
            value={officeNumber}
            onChange={(e) => setOfficeNumber(e.target.value)}
            style={{ marginLeft: "10px", padding: "5px" }}
          />
        </div>

        <button
          onClick={saveOffice}
          style={{ padding: "8px 16px" }}
        >
          Save
        </button>
      </div>

      {}
      <div style={{ marginBottom: "20px" }}>
        <label>Search by name or number: </label>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Type name or number..."
          style={{
            marginLeft: "10px",
            padding: "6px",
            width: "250px",
          }}
        />
      </div>

      {}
      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          width: "100%",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#f0f0f0" }}>
            <th>Office Name</th>
            <th>Office Number</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredOffices.length === 0 ? (
            <tr>
              <td
                colSpan="3"
                style={{ textAlign: "center" }}
              >
                No offices found
              </td>
            </tr>
          ) : (
            filteredOffices.map(function (office) {
              return (
                <tr key={office.id}>
                  <td>{office.name}</td>

                  <td>{office.officeNumber}</td>

                  <td>
                    <button
                      onClick={() =>
                        deleteOffice(office.officeNumber)
                      }
                      style={{
                        marginRight: "8px",
                        padding: "5px 10px",
                      }}
                    >
                      Delete
                    </button>

                    <button
                      disabled
                      style={{
                        padding: "5px 10px",
                        opacity: 0.5,
                      }}
                      title="Update will be done in the next class"
                    >
                      Update
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>

    </div>
  );
}

export default Office;
