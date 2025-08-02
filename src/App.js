// import logo from './logo.svg';
import React, { useState } from "react";
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    empId: "",
    month: "",
    activity: "",
    upskilling: "No",
    screenshot: null,
    link: "",
  });

  const [entries, setEntries] = useState([]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "screenshot") {
      setFormData((prev) => ({
        ...prev,
        screenshot: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEntries([...entries, formData]);
    setFormData({
      empId: "",
      month: "",
      activity: "",
      upskilling: "No",
      screenshot: null,
      link: "",
    });
  };

  return (
    <div className="formlayout">
      <h1 className="formheading">Monthly Submission Form</h1>

      <form onSubmit={handleSubmit} className="">
        <div className="fomrname">
          <label class="lableclass">Emp ID:</label>
          <input
            type="text"
            name="empId"
            value={formData.empId}
            onChange={handleChange}
            required
            className="inputclass"
          />
        </div>

        <div className="fomrname">
          <label class="lableclass">Month:</label>
          <input
            type="month"
            name="month"
            value={formData.month}
            onChange={handleChange}
            required
            className="inputclass"
          />
        </div>

        <div className="fomrname">
          <label class="lableclass">Activity / Presentation:</label>
          <input
            type="text"
            name="activity"
            value={formData.activity}
            onChange={handleChange}
            required
            className="inputclass"
          />
        </div>

        <div className="fomrname">
          <label class="lableclass">Upskilling:</label>
          <select
            name="upskilling"
            value={formData.upskilling}
            onChange={handleChange}
            className="inputclass"
          >
            <option value="No">No</option>
            <option value="Yes">Yes</option>
          </select>
        </div>

        {formData.upskilling === "Yes" && (
          <div className="fomrname">
            <label class="lableclass">Upskilling Screenshot:</label>
            <input
              type="file"
              name="screenshot"
              accept="image/*"
              onChange={handleChange}
              className="inputclass"
            />
          </div>
        )}

        <div className="fomrname">
          <label class="lableclass">Knowledge Sharing Link:</label>
          <input
            type="url"
            name="link"
            value={formData.link}
            onChange={handleChange}
            className="inputclass"
          />
        </div>

        <button type="submit" className="submitclass">
          Submit
        </button>
      </form>

      <h2 className="tableheading">Submitted Entries</h2>
      <table className="tbclass">
        <thead>
          <tr className="trclass">
            <th className="theading">Emp ID</th>
            <th className="theading">Month</th>
            <th className="theading">Activity</th>
            <th className="theading">Upskilling</th>
            <th className="theading">Screenshot</th>
            <th className="theading">Knowledge Link</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => (
            <tr key={index}>
              <td className="">{entry.empId}</td>
              <td className="">{entry.month}</td>
              <td className="">{entry.activity}</td>
              <td className="">{entry.upskilling}</td>
              <td className="">
                {entry.screenshot ? (
                  <a
                    href={URL.createObjectURL(entry.screenshot)}
                    target="_blank"
                    rel="noreferrer"
                    className=""
                  >
                    View
                  </a>
                ) : (
                  "N/A"
                )}
              </td>
              <td className="border p-2">
                {entry.link ? (
                  <a href={entry.link} target="_blank" rel="noreferrer" className="">
                    Link
                  </a>
                ) : (
                  "N/A"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
