import toast from "react-hot-toast";

export const handleErrorResponse = (err) => {
    try {
        if (!err) {
            toast.error("Internal server error.");
            return;
        }

        const errorData =
            err?.response?.data ||
            err?.data ||
            err;

        if (Array.isArray(errorData.errors) && errorData.errors.length > 0) {
            errorData.errors.forEach((msg, index) => {
                if (typeof msg === "string") {
                    const parts = msg.split(":");
                    const formatted = parts.length > 1 ? parts.slice(1).join(":").trim() : msg;
                    setTimeout(() => toast.error(formatted), index * 400);
                }
            });
            return;
        }

        if (typeof errorData.errors === "string") {
            toast.error(errorData.errors);
            return;
        }

        if (typeof errorData.error === "string") {
            toast.error(errorData.error);
            return;
        }

        if (typeof errorData.message === "string" && errorData.message) {
            toast.error(errorData.message);
            return;
        }

        if (typeof err.message === "string") {
            toast.error(err.message);
            return;
        }

        const status = err?.response?.status;
        if (status) {
            if (status === 401) return;
            else if (status === 404) toast.error("Requested resource not found.");
            else if (status >= 500) toast.error("Server error. Please try again later.");
            return;
        }

        toast.error("Internal server error.");
    } catch (e) {
        console.error("[handleErrorResponse failed]", e, err);
        toast.error("Unexpected error occurred.");
    }
};
