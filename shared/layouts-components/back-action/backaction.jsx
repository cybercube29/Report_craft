import SpkBreadcrumb from '@/shared/@spk-reusable-components/reusable-uielements/spk-breadcrumb'
import Link from 'next/link'

const Backaction = (props) => {
    return (
        <>
            <div className="d-flex align-items-center justify-content-between page-header-breadcrumb flex-wrap gap-2">
                <div>
                    {props.title && (
                        <SpkBreadcrumb Customclass="mb-1">
                            <li className="breadcrumb-item"><Link scroll={false} href="#!">{props.title}</Link></li>
                            {props.subtitle && (
                                <li className="breadcrumb-item">
                                    <Link scroll={false} href="#">{props.subtitle}</Link>
                                </li>
                            )}
                            <li className="breadcrumb-item active" aria-current="page">{props.currentpage}</li>
                        </SpkBreadcrumb>
                    )}
                    <div className="d-flex cursor-pointer" onClick={props.backHandler}>
                        <i className="ri-arrow-go-back-line me-2"></i>
                        <h1 className="page-title fw-medium fs-18 mb-0">Back</h1>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Backaction