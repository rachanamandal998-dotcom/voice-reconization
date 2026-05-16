import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Text from "./Text";

test("check text render", () => {
  render(<Text />);

  const textElement = screen.getByText(/Hello Rachana.How are you?/i);
  expect(textElement).toBeInTheDocument();

  const imageElement = screen.getByAltText("Ai Iamge");
  expect(imageElement).toBeInTheDocument();



})

test("testing input", () => {
  render(<Text />)
  let checkInput = screen.getByRole("textbox");
  expect(checkInput).toBeInTheDocument();

})