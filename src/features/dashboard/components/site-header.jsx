import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { useLocation } from "react-router-dom"

export function SiteHeader() {
  const location = useLocation()
  const pathName = location.pathname

  const getHeaderContent = () => {
    if (pathName === "/dashboard") return null
    if (pathName === "/dashboard/savings") return "Savings Accounts"
    if (pathName === "/dashboard/savings/create") return "Create Savings Account"
    if (pathName === "/dashboard/savings/:id") return "Savings Account"
    if (pathName === "/dashboard/savings/:id/deposit") return "Deposit"
    if (pathName === "/dashboard/savings/:id/withdraw") return "Withdraw"
    if (pathName === "/dashboard/payments/saved-methods") return "Saved Payment Methods"
    if (pathName === "/dashboard/transactions") return "Transactions"
    if (pathName === "/dashboard/transactions/:id") return "Transaction"
    if (pathName === "/dashboard/admin") return "Admin Dashboard"
    if (pathName === "/dashboard/admin/users") return "Users"
    if (pathName === "/dashboard/admin/savings") return "Savings"
    if (pathName === "/dashboard/admin/logs") return "Audit Logs"
    if (pathName === "/dashboard/admin/savings/:id") return "Savings Account"
    if (pathName.startsWith("/account/profile")) return "Profile"
    if (pathName.startsWith("/account/change-password")) return "Change Password"
    if (pathName.startsWith("/account/sessions")) return "Sessions"
    if (pathName.startsWith("/account")) return "Account"
    return "Dashboard"
  }
  const headerContent = getHeaderContent()
  return (
    <header
      className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mx-2 h-4 data-vertical:self-auto" />
        <h1 className="text-base font-medium"> {headerContent}</h1>
      </div>
    </header>
  );
}
