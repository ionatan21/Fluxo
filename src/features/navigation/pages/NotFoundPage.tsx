import { BrandLogo, Card, EmptyState, Icon } from '../../../shared/ui'
import { LinkButton } from '../../../shared/navigation/LinkButton'
import './not-found.css'

export function NotFoundPage() {
  return (
    <main className="not-found-page">
      <BrandLogo size="md" />
      <Card padding="none">
        <EmptyState description="La página que buscas no existe o cambió de dirección."
          icon={<span className="not-found-page__code">404</span>} title="No encontramos esta página" />
        <div className="not-found-page__action"><LinkButton leadingIcon={<Icon name="arrow-right" size={18} />} to="/">Volver al inicio</LinkButton></div>
      </Card>
    </main>
  )
}

