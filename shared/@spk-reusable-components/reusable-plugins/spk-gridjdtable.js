import { Grid } from "gridjs-react";
import React, { Fragment } from "react";
import { h } from "gridjs";

const SpkGridjstables = ({
    Data,
    Columns,
    Search,
    Pagination,
    Sort,
    reSizable,
    Height,
    width,
    fixedHeader,
    columnRenderers = {} 
}) => {

    // Column definitions: if renderer available, use it
    const columnDefs = Columns.map((col) => {
        if (typeof col === "string") {
            if (columnRenderers[col]) {
                return {
                    name: col,
                    formatter: (cell) => columnRenderers[col](cell, h),
                };
            }
            return col;
        }
        return col;
    });

    return (
        <Fragment>
            <Grid
                data={Data}
                columns={columnDefs}
                search={Search}
                pagination={Pagination}
                sort={Sort}
                resizable={reSizable}
                fixedHeader={fixedHeader}
                height={Height}
                width={width}
            />
        </Fragment>
    );
};

export default SpkGridjstables;