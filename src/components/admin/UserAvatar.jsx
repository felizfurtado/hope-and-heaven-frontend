import { useState } from "react";
import { initialsOf } from "../../utils/adminFormat";

export default function UserAvatar({ user, size = 44 }) {
  const [failed, setFailed] = useState(false);
  const style = { width: size, height: size };

  if (user.profile_picture && !failed) {
    return (
      <img
        src={user.profile_picture}
        alt=""
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={style}
        className="shrink-0 rounded-full object-cover"
      />
    );
  }

  return (
    <div
      style={{ ...style, fontSize: size * 0.3 }}
      className="grid shrink-0 place-items-center rounded-full bg-[#E6EEE7] font-semibold text-[#174735]"
    >
      {initialsOf(user.full_name)}
    </div>
  );
}
