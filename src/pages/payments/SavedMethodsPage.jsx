import { useState } from 'react';
import { PaginationControls } from '@/components/common/PaginationControls';
import { getPaginatedData } from '@/lib/pagination';
import { useSavedPaymentMethods } from '@/features/payments/hooks/useSavedPaymentMethods';
import { useDeleteSavedPaymentMethod } from '@/features/payments/hooks/useDeleteSavedPaymentMethod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { Trash2, ShieldCheck, CreditCard, Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function SavedMethodsPage() {
  const [page, setPage] = useState(1);
  const { data: response, isLoading } = useSavedPaymentMethods(page);
  const pageData = getPaginatedData(response);
  const savedMethods = pageData.items;

  const deleteMutation = useDeleteSavedPaymentMethod();

  const [methodToDelete, setMethodToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteClick = (method) => {
    setMethodToDelete(method);
  };

  const handleConfirmDelete = () => {
    if (!methodToDelete) return;
    setIsDeleting(true);
    deleteMutation.mutate(methodToDelete.id, {
      onSuccess: () => {
        toast.success('Payment method removed successfully.');
        setMethodToDelete(null);
        setIsDeleting(false);
      },
      onError: (err) => {
        toast.error(err.response?.data?.message || 'Failed to remove payment method.');
        setIsDeleting(false);
      },
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">Saved Payment Methods</h1>
        <p className="text-muted-foreground text-sm">
          Manage your saved mobile money wallets. Methods are added automatically during deposits.
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <Card key={i} className="overflow-hidden">
              <CardHeader className="pb-3">
                <Skeleton className="h-5 w-24 mb-2" />
                <Skeleton className="h-4 w-40" />
              </CardHeader>
              <CardContent className="flex justify-between items-center">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-8 w-16" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : savedMethods.length === 0 ? (
        <Card className="border-dashed py-12 text-center bg-muted/20">
          <CardContent className="space-y-4">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
              <CreditCard className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-semibold text-lg">No saved payment methods yet</h3>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                One gets added automatically the first time you make a deposit.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {savedMethods.map((method) => {
            const isTNM = method.provider === 'TNM';

            return (
              <Card
                key={method.id}
                className="overflow-hidden hover:border-muted-foreground/30 transition-all"
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xxs text-white ${
                          isTNM ? 'bg-[#E51B24]' : 'bg-[#FF0000]'
                        }`}
                      >
                        {isTNM ? 'TNM' : 'Air'}
                      </div>
                      <div>
                        <CardTitle className="text-base font-semibold">
                          {isTNM ? 'TNM Mpamba' : 'Airtel Money'}
                        </CardTitle>
                        <CardDescription className="text-xs font-mono mt-0.5">
                          {method.phoneNumber}
                        </CardDescription>
                      </div>
                    </div>

                    {method.isVerified ? (
                      <Badge className="bg-emerald-500/10 text-emerald-600 border-none flex items-center gap-1 text-[10px] px-2 py-0.5">
                        <ShieldCheck className="w-3 h-3" /> Verified
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-muted-foreground border-border text-[10px] px-2 py-0.5">
                        Pending
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex justify-between items-center pt-2">
                  <span className="text-xs text-muted-foreground">
                    Saved:{' '}
                    {method.updatedAt
                      ? new Date(method.updatedAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })
                      : 'N/A'}
                  </span>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteClick(method)}
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive size-8 p-0"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <PaginationControls
        page={pageData.page ?? page}
        totalPages={pageData.totalPages ?? 0}
        onPageChange={setPage}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={Boolean(methodToDelete)}
        onOpenChange={(open) => !open && setMethodToDelete(null)}
      >
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg font-bold">
              Remove this payment method?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm text-muted-foreground">
              Are you sure you want to remove this saved payment method? You will have to re-enter
              your details next time.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {methodToDelete && (
            <div className="bg-muted/40 p-4 rounded-xl flex items-center gap-3 border border-border">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xxs text-white ${
                  methodToDelete.provider === 'TNM' ? 'bg-[#E51B24]' : 'bg-[#FF0000]'
                }`}
              >
                {methodToDelete.provider === 'TNM' ? 'TNM' : 'Air'}
              </div>
              <div className="text-sm">
                <div className="font-semibold">
                  {methodToDelete.provider === 'TNM' ? 'TNM Mpamba' : 'Airtel Money'}
                </div>
                <div className="text-xs text-muted-foreground font-mono">
                  {methodToDelete.phoneNumber}
                </div>
              </div>
            </div>
          )}

          <AlertDialogFooter className="flex gap-2">
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              disabled={isDeleting}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground font-bold"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Removing...
                </>
              ) : (
                'Remove'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
