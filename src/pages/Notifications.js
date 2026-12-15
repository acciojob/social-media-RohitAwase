import React from "react";

function Notifications({ notifications = [], refreshNotifications }) {
  return (
    <div>
      <h2>Notifications</h2>

      <button type="button" className="button" onClick={refreshNotifications}>
        Refresh Notifications
      </button>

      <section className="notificationsList">
        {Array.isArray(notifications) &&
          notifications.map((notification) => (
            <div key={notification.id}>{notification.message}</div>
          ))}
      </section>
    </div>
  );
}

export default Notifications;
