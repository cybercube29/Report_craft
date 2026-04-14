import SpkBreadcrumb from '@/shared/@spk-reusable-components/reusable-uielements/spk-breadcrumb' 
import SpkButton from '@/shared/@spk-reusable-components/reusable-uielements/spk-button' 
import Link from 'next/link' 
import { useRouter } from 'next/navigation';

const Pageheader = ({
  title,
  subtitle,
  subtitleLink,
  currentpage,
  backAction = true,      
  addDataHandler,
  handleAction,
  actionTitle
}) => {

  const router = useRouter();
  const handleBack = () => {
    router.back();
  };

  return (
    <>
      <div className="d-flex align-items-center justify-content-between page-header-breadcrumb flex-wrap gap-2 my-2">
        <div>
          <SpkBreadcrumb Customclass="mb-1">
            <li className="breadcrumb-item"><Link scroll={false} href="/">{title}</Link></li>
            {subtitle && (
              <li className="breadcrumb-item">
                <Link scroll={false} href={subtitleLink}>{subtitle}</Link>
              </li>
            )}
            <li className="breadcrumb-item active" aria-current="page">{currentpage}</li>
          </SpkBreadcrumb>

          {backAction && (
            <div className="d-flex align-items-center cursor-pointer" onClick={handleBack}>
              <i className="bi bi-arrow-left fw-bold fs-20 me-2"></i>
              <h1 className="page-title fw-medium fs-18 mb-0">Back</h1>
            </div>
          )}
        </div>

        {addDataHandler && (
          <div className="btn-list">
            <SpkButton Buttonvariant='primary' Customclass="me-0" onClickfunc={addDataHandler}>
              <i className="ri-add-line me-1"></i> Add New
            </SpkButton>
          </div>
        )}

        {handleAction && (
          <div className="btn-list">
            <SpkButton Buttonvariant='primary' Customclass="me-0" onClickfunc={handleAction}>
              {actionTitle}
            </SpkButton>
          </div>
        )}
      </div>
    </>
  );
};

export default Pageheader;