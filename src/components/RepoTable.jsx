import React from "react";
import { Table } from "react-bootstrap";

function RepoTable({ repos, page, limit }) {
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Repo Name</th>
          <th>Description</th>
          <th>Link</th>
        </tr>
      </thead>
      <tbody>
        {repos.length > 0 ? (
          repos.map((repo, idx) => (
            <tr key={repo.id}>
              <td>{(page - 1) * limit + idx + 1}</td>
              <td>{repo.name}</td>
              <td>{repo.description || "No description"}</td>
              <td>
                <a href={repo.html_url} target="_blank" rel="noreferrer">
                  View Repo
                </a>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4" className="text-center">
              No repos found.
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
}

export default RepoTable;
