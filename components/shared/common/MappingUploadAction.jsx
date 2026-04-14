import { Button } from "react-bootstrap";

const MappingUploadAction = ({ handler }) => {
  return (
    <div className="d-flex align-items-center flex-wrap gap-2">
      <p className="mb-0">
        Tip: Once your data has been successfully added or uploaded, you can now
        proceed to upload the{" "}
        <b className="">
          Mapping File
          <Button
            variant="primary-transparent"
            className="btn btn-sm btn-icon rounded-pill btn-wave ms-2"
            onClick={handler}
          >
            <i className="ri-upload-cloud-2-line fs-6"></i>
          </Button>
        </b>
      </p>
    </div>
  );
};

export default MappingUploadAction;
