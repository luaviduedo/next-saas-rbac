import { NavLink } from './nav-link'
import { Button } from './ui/button'
import { ability, getCurrentOrg } from '@/auth/auth'

export async function Tabs() {
  const currentOrg = await getCurrentOrg()
  const permissions = await ability()

  const canUpdateOrganization = permissions?.can('update', 'Organization')
  const canGetBilling = permissions?.can('get', 'Billing')
  const canGetMembers = permissions?.can('get', 'User')
  const canGetProject = permissions?.can('get', 'Project')

  return (
    <div className="border-b py-4">
      <nav className="mx-auto flex max-w-[1280px] items-center gap-2">
        {canGetProject && (
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="text-muted-foreground data-[current=true]:border-border data-[current=true]:text-foreground border border-transparent"
          >
            <NavLink href={`/org/${currentOrg}/`}>Projects</NavLink>
          </Button>
        )}

        {canGetMembers && (
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="text-muted-foreground data-[current=true]:border-border data-[current=true]:text-foreground border border-transparent"
          >
            <NavLink href={`/org/${currentOrg}/members`}>Members</NavLink>
          </Button>
        )}
        {(canUpdateOrganization || canGetBilling) && (
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="text-muted-foreground data-[current=true]:border-border data-[current=true]:text-foreground border border-transparent"
          >
            <NavLink href={`/org/${currentOrg}/settings`}>
              Settings & Billing
            </NavLink>
          </Button>
        )}
      </nav>
    </div>
  )
}
