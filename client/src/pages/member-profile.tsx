import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Gift, Calendar, Clock } from "lucide-react";

export default function MemberProfile() {
  const { encryptedUrl } = useParams();

  const { data, isLoading, error } = useQuery<{
    member: any;
    transactions: any[];
  }>({
    queryKey: ["/api/member-profile", encryptedUrl],
    enabled: !!encryptedUrl,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <CreditCard className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Member Not Found</h2>
              <p className="text-gray-600">The member profile could not be found or has been deactivated.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { member, transactions } = data;

  const getPlanColor = (plan: string) => {
    switch (plan.toLowerCase()) {
      case 'vip': return 'bg-gradient-to-br from-purple-500 to-blue-600';
      case 'family': return 'bg-gradient-to-br from-green-500 to-teal-600';
      case 'solo': return 'bg-gradient-to-br from-orange-500 to-red-600';
      default: return 'bg-gray-500';
    }
  };

  const getPlanCashback = (plan: string) => {
    switch (plan.toLowerCase()) {
      case 'vip': return '10%';
      case 'family': return '5%';
      case 'solo': return '2%';
      default: return '0%';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Member Info Card */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center space-x-4">
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-lg ${getPlanColor(member.plan)}`}>
                {member.plan.toUpperCase()}
              </div>
              <div className="flex-1">
                <CardTitle className="text-2xl">{member.name}</CardTitle>
                <p className="text-gray-600">Card #{member.cardNumber}</p>
                <Badge variant="secondary" className="mt-1">
                  {member.plan.toUpperCase()} Plan ({getPlanCashback(member.plan)} Cashback)
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <CreditCard className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                <div className="text-sm text-gray-600">Current Balance</div>
                <div className="text-xl font-bold text-gray-900">${member.balance}</div>
              </div>
              
              <div className="bg-accent/10 p-4 rounded-lg text-center">
                <Gift className="w-6 h-6 text-accent mx-auto mb-2" />
                <div className="text-sm text-gray-600">Cashback</div>
                <div className="text-xl font-bold text-accent">${member.cashback}</div>
              </div>
              
              {member.birthday && (
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <Calendar className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-sm text-gray-600">Birthday</div>
                  <div className="text-sm font-medium text-blue-600">
                    {new Date(member.birthday).toLocaleDateString()}
                  </div>
                </div>
              )}
              
              {member.anniversary && (
                <div className="bg-pink-50 p-4 rounded-lg text-center">
                  <Calendar className="w-6 h-6 text-pink-600 mx-auto mb-2" />
                  <div className="text-sm text-gray-600">Anniversary</div>
                  <div className="text-sm font-medium text-pink-600">
                    {new Date(member.anniversary).toLocaleDateString()}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Recent Transactions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {transactions.length === 0 ? (
              <p className="text-gray-600 text-center py-8">No transactions found.</p>
            ) : (
              <div className="space-y-4">
                {transactions.map((transaction, index) => (
                  <div key={transaction.id}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900">{transaction.description}</div>
                        <div className="text-sm text-gray-600">
                          {new Date(transaction.createdAt).toLocaleString()}
                        </div>
                      </div>
                      <div className={`font-bold ${
                        parseFloat(transaction.amount) >= 0 ? 'text-accent' : 'text-red-600'
                      }`}>
                        {parseFloat(transaction.amount) >= 0 ? '+' : ''}${Math.abs(parseFloat(transaction.amount)).toFixed(2)}
                      </div>
                    </div>
                    {index < transactions.length - 1 && <Separator className="mt-4" />}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
