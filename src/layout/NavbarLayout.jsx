import { Outlet } from "react-router-dom";
import Navigator from "../components/Navigator/Navigator";

export default function NavbarLayout() {
  return (
    <>
      <Outlet />
      <Navigator />
    </>
  );
}
