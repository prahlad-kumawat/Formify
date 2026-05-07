import React, { useState, useEffect } from "react";
import {
  LegacyCard,
  Form,
  FormLayout,
  TextField,
  Button,
  Page,
  DataTable
} from "@shopify/polaris";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rows, setRows] = useState([]);


  // ✅ Load data
const fetchData = async () => {
  try {
    const res = await fetch("http://localhost:5000/contact");
    const data = await res.json();

    const formatted = data.map(item => [item.name, item.email]);
    setRows(formatted);
  } catch (err) {
    console.error("Fetch Error:", err);
  }
};
  // ✅ Load existing submissions on page load
useEffect(() => {
  fetchData();
}, []);
// ✅ Submit form
const handleSubmit = async () => {
  if (!name || !email) return;

  try {
    await fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email })
    });

    setName("");
    setEmail("");

    fetchData();
  } catch (err) {
    console.error("Submit Error:", err);
  }
};

  return (
    <Page title="Contact Form">
      <LegacyCard sectioned>
        <Form onSubmit={handleSubmit}>
          <FormLayout>
            <TextField
              label="Name"
              value={name}
              onChange={setName}
              autoComplete="off"
            />

            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={setEmail}
              autoComplete="off"
            />

            <Button submit primary>
              Submit
            </Button>
          </FormLayout>
        </Form>
      </LegacyCard>

      <LegacyCard title="Submissions">
        <DataTable
          columnContentTypes={["text", "text"]}
          headings={["Name", "Email"]}
          rows={rows}
        />
      </LegacyCard>
    </Page> 
  );
}

export default Contact;