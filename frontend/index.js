const userEntry = document.getElementById("customerForm");
const recordsTable = document.getElementById("records");

window.onload = getAllUsers;
// Create a user
userEntry.addEventListener("submit", async (e) => {
  e.preventDefault();

  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const planType = document.getElementById("planType").value;
  const expiryDate = document.getElementById("date").value;

  const userData = {
    firstName,
    lastName,
    email,
    phone,
    expiryDate,
    planType,
  };
  try {
    const response = await fetch("http://localhost:3000/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    getAllUsers();

    const result = await response.json(); // read the server response
    // console.log(result.message)
    if (!response.ok) {
      // If backend sends error
      if (result.message.includes("duplicate key error")) {
        alert(
          "This email is already registered! Please use a different email."
        );
      } else {
        alert("Something went wrong: " + result.message);
      }
    }
  } catch (error) {
    alert("Error occurred: " + error.message);
  }
  e.target.reset();
});

// Get all users
async function getAllUsers() {
  recordsTable.innerHTML = "";
  const response = await fetch("http://localhost:3000/user");
  const users = await response.json();
  //   console.log(users);

  users.forEach((element) => {
    // console.log(element.lastName);
    const Row = document.createElement("tr");
    Row.innerHTML = `
      <td class="name">${element.firstName} ${element.lastName}</td>
      <td class="email">${element.email}</td>
      <td class="phone">${element.phone}</td>
      <td class="planType">${element.planType || "N/A"}</td>
      <td class="expiryDate">${new Date(element.expiryDate).toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      )}</td>
      <td class="act"><button class="btn btn-danger" onclick="deleteUser('${
        element._id
      }')">Delete</button><button onclick="enableEdit(this, '${
      element._id
    }')" class="btn btn-primary">Update</button></td>
    `;
    // `
    // // card.innerHTML = `<ul>
    //     <li class="name">${element.firstName} ${element.lastName}</li>
    //     <li class="email">${element.email}</li>
    //     <li class="phone">${element.phone}</li>
    //     <li class="planType">${element.planType || "N/A"}</li>
    //     <li class="expiryDate date" type="date">${element.expiryDate}</li>
    //     <li><button onclick="deleteUser('${element._id}')">Delete</button></li>
    //     <li><button onclick="enableEdit(this, '${element._id}')">Update</button></li>
    //   </ul>`;
    // console.log(element.expiryDate)
    recordsTable.appendChild(Row);
  });
}

async function deleteUser(id) {
  try {
    const response = await fetch(`http://localhost:3000/user/${id}`, {
      method: "DELETE",
    });
    const data = await response.json();
    console.log(data.message);
    getAllUsers();
  } catch (error) {
    console.log(error.message);
  }
}

async function enableEdit(button, id) {
  const tr = button.parentElement.parentElement;
  // console.log(tr)
  const nametd = tr.querySelector(".name");
  const emailtd = tr.querySelector(".email");
  const phonetd = tr.querySelector(".phone");
  const expirytd = tr.querySelector(".expiryDate");
  const planTypetd = tr.querySelector(".planType");

  const [firstName, lastName] = nametd.innerText.split(" ");
  nametd.innerHTML = `
    <input type="text" id="editFirstName" value="${firstName}" placeholder="First Name" />
    <input type="text" id="editLastName" value="${lastName}" placeholder="Last Name" />
  `;
  emailtd.innerHTML = `<input type="email" id="editEmail" value="${emailtd.innerText}" />`;
  phonetd.innerHTML = `<input type="text" id="editPhone" value="${phonetd.innerText}" />`;
  expirytd.innerHTML = `<input type="date" id="date" name="date" min="1997-01-01" max="2030-12-31" value="${expirytd.date}"/>`;
  planTypetd.innerHTML = `
  <select id="editPlanType">
    <option value="500rs" ${
      planTypetd.planType === "500rs" ? "selected" : ""
    }>500rs</option>
    <option value="600rs" ${
      planTypetd.planType === "600rs" ? "selected" : ""
    }>600rs</option>
  </select>
`;

  button.innerText = "Save";
  button.onclick = function () {
    saveEdit(id, tr);
  };
}

async function saveEdit(id, ul) {
  const firstName = ul.querySelector("#editFirstName").value;
  const lastName = ul.querySelector("#editLastName").value;
  const email = ul.querySelector("#editEmail").value;
  const phone = ul.querySelector("#editPhone").value;
  const expiryDate = ul.querySelector("#date").value;
  const planType = ul.querySelector("#editPlanType").value;

  const updatedUser = {
    firstName,
    lastName,
    email,
    phone,
    expiryDate,
    planType,
    _id: id,
  };
  try {
    const response = await fetch(`http://localhost:3000/user/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedUser),
    });

    if (response.ok) {
      //   alert("User updated successfully!");
      console.log("The user was updated successfully");
      getAllUsers(); // Refresh the user list
    } else {
      const errorData = await response.json();
      console.log("Failed to update: " + errorData.message);
    }
  } catch (error) {
    console.log("Error occurred: " + error.message);
  }
  // console.log(id)
}

































// SAHEJAD KI GAAND ME DANDA