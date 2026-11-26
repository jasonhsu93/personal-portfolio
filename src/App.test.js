import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

test("renders hero with portrait and UBC, without Tsukuba, graduation date, or removed hero metrics", () => {
  const { container } = render(<App />);

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Jason Hsu",
  );
  expect(
    screen.getByAltText("Jason Hsu at a baseball stadium"),
  ).toBeInTheDocument();
  expect(
    screen.getByAltText("University of British Columbia crest"),
  ).toBeInTheDocument();
  expect(screen.getByAltText("Korotu Technology logo")).toBeInTheDocument();
  expect(screen.getByAltText("UBC AgroBot logo")).toBeInTheDocument();
  expect(screen.getByText("University of British Columbia")).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { level: 3, name: "Korotu Technology" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { level: 3, name: "UBC AgroBot" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { level: 3, name: "BasketBot" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { level: 3, name: "RoboRacer" }),
  ).toBeInTheDocument();
  expect(screen.getByText("SystemVerilog")).toBeInTheDocument();
  expect(screen.getByText("Peezs — YouTube")).toBeInTheDocument();

  // Confirm requested removals
  expect(container.textContent).not.toMatch(/Tsukuba/i);
  expect(container.textContent).not.toMatch(/vision, sensors, and hardware/i);
  expect(container.textContent).not.toMatch(/expected/i);
  expect(container.textContent).not.toMatch(/graduat/i);
  expect(container.textContent).not.toMatch(/2027|2028/);
});

test("interactive demos sit beside projects and switch cleanly", () => {
  render(<App />);

  const projectsSection = screen.getByRole("region", {
    name: "Things I’ve built.",
  });
  const tablist = within(projectsSection).getByRole("tablist", {
    name: "Interactive project demos",
  });
  expect(
    within(tablist).getByRole("tab", { name: "BasketBot" }),
  ).toHaveAttribute("aria-selected", "true");
  expect(within(projectsSection).getByText("SCORE")).toBeInTheDocument();

  fireEvent.click(within(tablist).getByRole("tab", { name: "LiDAR Tree" }));
  expect(within(projectsSection).getByText("EST. DBH")).toBeInTheDocument();

  fireEvent.click(within(tablist).getByRole("tab", { name: "RoboRacer" }));
  expect(within(projectsSection).getByText("+ Cone")).toBeInTheDocument();
});

test("toggles light LEGO Technic and dark Mindstorms themes cleanly", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
  expect(document.documentElement.getAttribute("data-theme")).toBe("dark");

  fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));
  expect(document.documentElement.getAttribute("data-theme")).toBe("light");
});

test("mini LEGO roamers talk when clicked and can be toggled off", () => {
  render(<App />);

  const builderBtn = screen.getByRole("button", {
    name: "Interact with LEGO Builder",
  });
  fireEvent.click(builderBtn);
  expect(screen.getByRole("status")).toHaveTextContent(/Drag me onto any card/i);

  const toggleBtn = screen.getByRole("button", { name: /Bots ON/i });
  fireEvent.click(toggleBtn);
  expect(
    screen.queryByRole("button", { name: "Interact with LEGO Builder" }),
  ).not.toBeInTheDocument();
});
