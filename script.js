import { users } from "./users.js";
 const tableBody = document.getElementById("tablebody");

 users.forEach(user => {
    const row =document.createElement("tr");

    row.innerHTML = `
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.role}</td>
        <td>${user.createdAt}</td>
        <td class="status-${user.status}">${user.status}</td>
    `;
    tableBody.appendChild(row);
 });
 