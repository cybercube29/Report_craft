"use client";

import { Button, Spinner } from "react-bootstrap";

const LoadingButton = ({ isLoading, children, disabled, ...props }) => {
  return (
    <Button
      {...props}
      disabled={isLoading || disabled}
      className={props.className}
    >
      {isLoading ? (
        <Spinner animation="border" size="sm" role="status" className="me-2" />
      ) : null}
      {isLoading ? "Please wait..." : children}
    </Button>
  );
};

export default LoadingButton;
