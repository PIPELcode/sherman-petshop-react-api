import { CatalogFilterContainer, CatalogFilterOptions, CatalogFilterTitle } from './CatalogFilterStyles'

const CatalogFilter = ({ onSelectCategory }) => {
    return (
        <CatalogFilterContainer>
            <CatalogFilterTitle>Filtrar por:</CatalogFilterTitle>
                <CatalogFilterOptions onClick={() => onSelectCategory("Todas")} >Todas</CatalogFilterOptions>
                <CatalogFilterOptions onClick={() => onSelectCategory("cucha")}>Cucha</CatalogFilterOptions>
                <CatalogFilterOptions onClick={() => onSelectCategory("alimento")}>Alimento</CatalogFilterOptions>
                <CatalogFilterOptions onClick={() => onSelectCategory("accesorios")}>Accesorios</CatalogFilterOptions>
                <CatalogFilterOptions onClick={() => onSelectCategory("comederos")}>Comederos</CatalogFilterOptions>
                <CatalogFilterOptions onClick={() => onSelectCategory("juguetes")}>Juguetes</CatalogFilterOptions>
                <CatalogFilterOptions onClick={() => onSelectCategory("jaulas")}>Jaulas</CatalogFilterOptions>
            <CatalogFilterTitle>Filtros Generales:</CatalogFilterTitle>
                <CatalogFilterOptions onClick={() => onSelectCategory("perros")}>Perros</CatalogFilterOptions>
                <CatalogFilterOptions onClick={() => onSelectCategory("gatos")}>Gatos</CatalogFilterOptions>
                <CatalogFilterOptions onClick={() => onSelectCategory("aves")}>Aves</CatalogFilterOptions>
        </CatalogFilterContainer>
    )
}

export default CatalogFilter