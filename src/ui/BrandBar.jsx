// Logo, name, bell and settings. Over the picture on Home; plain elsewhere.
import { useEffect, useState } from "react";
import logo from "../assets/logo3.png";
import { getNotificationSummary } from "../services/notifications";
import { Icon } from "./Icon";
import { Round } from "./ui";

export default function BrandBar({ plain = false }) {
  const [unread, setUnread] = useState(0);
  useEffect(() => {
    let active = true;
    getNotificationSummary()
      .then((r) => active && setUnread(r.unread))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className={plain ? "home-brand plain" : "home-brand"}>
      <span className="logo"><img src={logo} alt="" /></span>
      <div className="grow">
        <p className="title">Hope &amp; Heaven</p>
        <p className="by">BY ASHER</p>
      </div>
      <Round to="/notifications" label={unread ? `Notifications, ${unread} new` : "Notifications"} kind={plain ? "" : "light"} style={{ position: "relative" }}>
        <Icon name="bell" />
        {unread > 0 && <span className="dot" />}
      </Round>
      <Round to="/profile" icon="user" label="Settings" kind={plain ? "" : "light"} />
    </div>
  );
}
