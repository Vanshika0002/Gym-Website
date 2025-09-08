  window.addEventListener("scroll", function() {
      const navbar = document.querySelector("nav.first_section");
      if (window.scrollY > 50) {
        navbar.classList.add("shrink");
      } else {
        navbar.classList.remove("shrink");
      }
    });


  const form = document.querySelector("#applyForm");
  const statusEl = document.querySelector("#formStatus");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // form data collect करना
    const formData = {
      name: form.name.value.trim(),
      message: form.Message.value.trim(),
      phone: form.Phone.value.trim(),
      email: form.email.value.trim(),
      details: form.details.value.trim()
    };

    try {
      // API पर data POST करना
      let res = await fetch("http://localhost:3000/formdata", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        statusEl.textContent = "✅ Application Submitted!";
        statusEl.style.color = "green";
        form.reset();
      } else {
        statusEl.textContent = "❌ Error submitting form.";
        statusEl.style.color = "red";
      }
    } catch (error) {
      console.error(error);
      statusEl.textContent = "⚠️ Server not responding.";
      statusEl.style.color = "red";
    }
  });

async function deleteData(id) {
  try {
    let res = await fetch(`http://localhost:3000/formdata/${id}`, {
      method: "DELETE"
    });

    if (res.ok) {
      console.log(`✅ Record with id ${id} deleted`);
    } else {
      console.log("❌ Failed to delete");
    }
  } catch (err) {
    console.error("⚠️ Error deleting data", err);
  }
}

deleteData("db76");
