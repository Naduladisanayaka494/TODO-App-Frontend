import Form from "next/form";

export default function Page() {
  return (
    <Form action="/search">
      <input placeholder="Enter name"></input>
      <input placeholder="Enter id"></input>
      <button type="submit">Submit</button>
    </Form>
  );
}
