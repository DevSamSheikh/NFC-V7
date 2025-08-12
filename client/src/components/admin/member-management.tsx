import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Plus, Edit, Eye, Trash2 } from "lucide-react";
import type { Member } from "@shared/schema";

interface MemberManagementProps {
  members: Member[];
  searchTerm: string;
}

export default function MemberManagement({ members, searchTerm }: MemberManagementProps) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newMember, setNewMember] = useState({
    name: "",
    email: "",
    phone: "",
    cardNumber: "",
    pin: "",
    plan: "solo",
    balance: "0.00",
    cashback: "0.00"
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createMemberMutation = useMutation({
    mutationFn: async (memberData: any) => {
      const response = await apiRequest("POST", "/api/members", memberData);
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Member created successfully!" });
      setIsCreateModalOpen(false);
      setNewMember({
        name: "",
        email: "",
        phone: "",
        cardNumber: "",
        pin: "",
        plan: "solo",
        balance: "0.00",
        cashback: "0.00"
      });
      queryClient.invalidateQueries({ queryKey: ["/api/members"] });
    },
    onError: (error: any) => {
      toast({ 
        title: "Failed to create member", 
        description: error.message,
        variant: "destructive" 
      });
    }
  });

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.cardNumber.includes(searchTerm)
  );

  const handleCreateMember = () => {
    createMemberMutation.mutate({
      ...newMember,
      encryptedUrl: `encrypted_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    });
  };

  const getPlanBadgeColor = (plan: string) => {
    switch (plan.toLowerCase()) {
      case 'vip': return 'bg-purple-100 text-purple-800';
      case 'family': return 'bg-green-100 text-green-800';
      case 'solo': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Member Management</CardTitle>
          <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add New Member
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Create New Member</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={newMember.name}
                      onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      value={newMember.cardNumber}
                      onChange={(e) => setNewMember({...newMember, cardNumber: e.target.value})}
                      placeholder="1234"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newMember.email}
                    onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                    placeholder="john@example.com"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={newMember.phone}
                      onChange={(e) => setNewMember({...newMember, phone: e.target.value})}
                      placeholder="+1234567890"
                    />
                  </div>
                  <div>
                    <Label htmlFor="pin">PIN (4 digits)</Label>
                    <Input
                      id="pin"
                      type="password"
                      maxLength={4}
                      value={newMember.pin}
                      onChange={(e) => setNewMember({...newMember, pin: e.target.value})}
                      placeholder="1234"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="plan">Membership Plan</Label>
                    <Select value={newMember.plan} onValueChange={(value) => setNewMember({...newMember, plan: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="solo">Solo (2% Cashback)</SelectItem>
                        <SelectItem value="family">Family (5% Cashback)</SelectItem>
                        <SelectItem value="vip">VIP (10% Cashback)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="balance">Initial Balance</Label>
                    <Input
                      id="balance"
                      type="number"
                      step="0.01"
                      value={newMember.balance}
                      onChange={(e) => setNewMember({...newMember, balance: e.target.value})}
                      placeholder="0.00"
                    />
                  </div>
                </div>
                
                <div className="flex space-x-3 pt-4">
                  <Button variant="outline" onClick={() => setIsCreateModalOpen(false)} className="flex-1">
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleCreateMember}
                    disabled={createMemberMutation.isPending || !newMember.name || !newMember.cardNumber || newMember.pin.length !== 4}
                    className="flex-1"
                  >
                    {createMemberMutation.isPending ? "Creating..." : "Create Member"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Card #</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Balance</TableHead>
              <TableHead>Cashback</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredMembers.map((member) => (
              <TableRow key={member.id}>
                <TableCell>
                  <div>
                    <div className="font-medium">{member.name}</div>
                    <div className="text-sm text-gray-500">{member.email}</div>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm">{member.cardNumber}</TableCell>
                <TableCell>
                  <Badge className={getPlanBadgeColor(member.plan)}>
                    {member.plan.toUpperCase()}
                  </Badge>
                </TableCell>
                <TableCell className="font-medium">${member.balance}</TableCell>
                <TableCell className="font-medium text-accent">${member.cashback}</TableCell>
                <TableCell>
                  <Badge variant={member.isActive ? "default" : "secondary"}>
                    {member.isActive ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Eye className="w-3 h-3" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Edit className="w-3 h-3" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {filteredMembers.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No members found.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
