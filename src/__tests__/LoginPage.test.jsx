import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import LoginPage from "../pages/LoginPage";

describe("Login Page Validation", () => {
  test("shows error if phone does not start with +254", () => {
    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );

    fireEvent.change(screen.getByLabelText(/phone number/i), {
      target: { value: "123456" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /login/i })
    );

    expect(
      screen.getByText(/must start with \+254/i)
    ).toBeInTheDocument();
  });
});