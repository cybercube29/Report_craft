import Swal from "sweetalert2";

const DevSubmitAlert = () => {
    const handleSubmit = () => {
        Swal.fire({
            title: "Do you want to proceed?",
            text: "Please save it before moving to the next step.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, Save & Proceed",
            cancelButtonText: "Cancel",
        }).then(async (result) => {
            if (result.isConfirmed) {
                await new Promise((resolve) => setTimeout(resolve, 1000));
                Swal.fire({
                    title: "Saved!",
                    text: "Your data has been saved.",
                    icon: "success",
                    timer: 1200,
                    showConfirmButton: false,
                });

            }
        });
    };
    return { handleSubmit };
};

export default DevSubmitAlert;
