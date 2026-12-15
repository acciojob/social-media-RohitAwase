import React from "react";

function Notifications({ notifications, refreshNotifications }) {
  return (
    <section>
      <h2>Notifications</h2>

      <button className="button" type="button" onClick={refreshNotifications}>
        Refresh Notifications
      </button>

      <section className="notificationsList">
        {notifications.length > 0 &&
          notifications.map((notification) => (
            <div key={notification.id}>{notification.message}</div>
          ))}
      </section>
    </section>
  );
}

export default Notifications;
