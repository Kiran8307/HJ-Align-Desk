import React from 'react';

function HasAccess() {
    const hasAccess = (allowedRoles) => {
        const userRole = localStorage.getItem("role");
        return allowedRoles.includes(userRole);
      };
      return hasAccess;
}

export default HasAccess;
