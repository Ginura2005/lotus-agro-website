import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  LayoutDashboard, 
  Package, 
  MessageSquare, 
  Plus, 
  Trash2, 
  Edit2, 
  LogOut, 
  LogIn,
  CheckCircle2,
  X,
  Loader2,
  Users,
  ShieldAlert,
  Settings,
  Briefcase,
  UserCircle2
} from "lucide-react";
import { 
  auth, 
  db, 
  loginWithGoogle, 
  logout
} from "../firebase";
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy,
  Timestamp,
  getDoc,
  setDoc
} from "firebase/firestore";
import { onAuthStateChanged, User } from "firebase/auth";
import { cn } from "@/src/lib/utils";

import { SUPER_ADMIN_EMAILS } from "../siteConfig";
interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  benefits: string[];
  results: string;
  createdAt: any;
}

interface Lead {
  id: string;
  name: string;
  email: string;
  company?: string;
  location?: string;
  partnerType?: string;
  message: string;
  type: string;
  createdAt: any;
}

interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: string;
  status: "pending" | "approved" | "rejected";
  createdAt: any;
}

interface CustomRole {
  id: string;
  name: string;
  permissions: {
    can_manage_products: boolean;
    can_manage_leads: boolean;
    can_manage_users: boolean;
    can_manage_settings: boolean;
    can_manage_solutions: boolean;
  };
}

interface Solution {
  id: string;
  title: string;
  industry: string;
  description: string;
  features: string[];
  createdAt: any;
}

interface SiteSetting {
  id: string;
  value: string;
  label: string;
  category: "agriculture" | "waste_management" | "global";
}

interface TeamMember {
  id: string;
  name: string;
  role: string;          // e.g. "CEO", "Head of Research"
  bio: string;
  photoUrl: string;
  linkedinUrl?: string;
  order: number;         // hierarchy order (lower = higher rank)
  createdAt: any;
}

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [userRoleData, setUserRoleData] = useState<CustomRole | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [error, setError] = useState("");
  
  const [activeTab, setActiveTab] = useState<string>("products");
  
  const [products, setProducts] = useState<Product[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [usersList, setUsersList] = useState<UserProfile[]>([]);
  const [rolesList, setRolesList] = useState<CustomRole[]>([]);
  const [solutionsList, setSolutionsList] = useState<Solution[]>([]);
  const [settingsList, setSettingsList] = useState<SiteSetting[]>([]);
  const [teamList, setTeamList] = useState<TeamMember[]>([]);;
  
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    name: "",
    category: "agriculture",
    description: "",
    price: 0,
    image: "",
    benefits: "",
    results: ""
  });

  const [isSolutionModalOpen, setIsSolutionModalOpen] = useState(false);
  const [editingSolution, setEditingSolution] = useState<Solution | null>(null);
  const [solutionForm, setSolutionForm] = useState({
    title: "",
    industry: "agriculture",
    description: "",
    features: ""
  });

  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<CustomRole | null>(null);
  const [roleForm, setRoleForm] = useState<CustomRole>({
    id: "", name: "", permissions: { can_manage_products: false, can_manage_leads: false, can_manage_users: false, can_manage_settings: false, can_manage_solutions: false }
  });

  const [isSettingModalOpen, setIsSettingModalOpen] = useState(false);
  const [editingSetting, setEditingSetting] = useState<SiteSetting | null>(null);
  const [settingForm, setSettingForm] = useState<SiteSetting>({
    id: "", category: "global", label: "", value: ""
  });

  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [editingTeamMember, setEditingTeamMember] = useState<TeamMember | null>(null);
  const [teamForm, setTeamForm] = useState({
    name: "",
    role: "",
    bio: "",
    photoUrl: "",
    linkedinUrl: "",
    order: 10
  });

  // Check auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const userDoc = await getDoc(userDocRef);
          
          let profileData: UserProfile;

          if (!userDoc.exists()) {
            const isSuper = SUPER_ADMIN_EMAILS.includes((currentUser.email || '').toLowerCase());
            profileData = {
              uid: currentUser.uid,
              email: currentUser.email || '',
              displayName: currentUser.displayName || 'Admin User',
              photoURL: currentUser.photoURL || undefined,
              role: isSuper ? 'super-admin' : 'pending',
              status: isSuper ? 'approved' : 'pending',
              createdAt: Timestamp.now()
            };
            await setDoc(userDocRef, profileData);
          } else {
            profileData = userDoc.data() as UserProfile;
            
            let needsUpdate = false;
            let updates: any = {};

            if (!profileData.status) {
              profileData.status = 'pending';
              updates.status = 'pending';
              needsUpdate = true;
            }
            if (!profileData.role) {
              profileData.role = 'pending';
              updates.role = 'pending';
              needsUpdate = true;
            }
            if (!profileData.createdAt) {
              profileData.createdAt = Timestamp.now();
              updates.createdAt = Timestamp.now();
              needsUpdate = true;
            }
            if (currentUser.photoURL && profileData.photoURL !== currentUser.photoURL) {
              profileData.photoURL = currentUser.photoURL;
              updates.photoURL = currentUser.photoURL;
              needsUpdate = true;
            }

            if (needsUpdate) {
              await updateDoc(userDocRef, updates);
            }
          }
          
          setUserProfile(profileData);

          // Fetch Custom Role Permissions
          if (profileData.status === 'approved') {
            if (profileData.role === 'super-admin') {
              setUserRoleData({
                id: 'super-admin',
                name: 'Super Admin',
                permissions: { can_manage_products: true, can_manage_leads: true, can_manage_users: true, can_manage_settings: true, can_manage_solutions: true }
              });
            } else {
              const roleRef = doc(db, 'roles', profileData.role);
              const roleDoc = await getDoc(roleRef);
              if (roleDoc.exists()) {
                setUserRoleData({ id: roleDoc.id, ...roleDoc.data() } as CustomRole);
              }
            }
          }

        } catch (err) {
          console.error("Error fetching user profile:", err);
          setError("Failed to fetch user permissions.");
        }
      } else {
        setUserProfile(null);
        setUserRoleData(null);
      }
      setAuthChecking(false);
    });

    return () => unsubscribe();
  }, []);

  // Subscribe to collections
  useEffect(() => {
    if (!userProfile || userProfile.status !== 'approved' || !userRoleData) return;

    let unsubProducts = () => {};
    let unsubLeads = () => {};
    let unsubUsers = () => {};
    let unsubRoles = () => {};
    let unsubSolutions = () => {};
    let unsubSettings = () => {};

    if (userRoleData.permissions.can_manage_products) {
      unsubProducts = onSnapshot(query(collection(db, "products"), orderBy("createdAt", "desc")), (snap) => {
        setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() } as Product)));
      });
    }

    if (userRoleData.permissions.can_manage_leads) {
      unsubLeads = onSnapshot(query(collection(db, "leads"), orderBy("createdAt", "desc")), (snap) => {
        setLeads(snap.docs.map(d => ({ id: d.id, ...d.data() } as Lead)));
      });
    }

    if (userRoleData.permissions.can_manage_users) {
      unsubUsers = onSnapshot(query(collection(db, "users"), orderBy("createdAt", "desc")), (snap) => {
        setUsersList(snap.docs.map(d => d.data() as UserProfile));
      });
    }

    if (userProfile.role === 'super-admin') {
      unsubRoles = onSnapshot(collection(db, "roles"), (snap) => {
        setRolesList(snap.docs.map(d => ({ id: d.id, ...d.data() } as CustomRole)));
      });
    }

    if (userRoleData.permissions.can_manage_solutions) {
      unsubSolutions = onSnapshot(query(collection(db, "solutions"), orderBy("createdAt", "desc")), (snap) => {
        setSolutionsList(snap.docs.map(d => ({ id: d.id, ...d.data() } as Solution)));
      });
    }

    if (userRoleData.permissions.can_manage_settings) {
      unsubSettings = onSnapshot(collection(db, "site_settings"), (snap) => {
        setSettingsList(snap.docs.map(d => ({ id: d.id, ...d.data() } as SiteSetting)));
      });
    }

    // Team is always subscribed for super-admin
    if (userProfile.role === 'super-admin') {
      const unsubTeam = onSnapshot(
        query(collection(db, "team"), orderBy("order", "asc")),
        (snap) => setTeamList(snap.docs.map(d => ({ id: d.id, ...d.data() } as TeamMember)))
      );
      return () => {
        unsubProducts(); unsubLeads(); unsubUsers(); unsubRoles();
        unsubSolutions(); unsubSettings(); unsubTeam();
      };
    }

    return () => {
      unsubProducts();
      unsubLeads();
      unsubUsers();
      unsubRoles();
      unsubSolutions();
      unsubSettings();
    };
  }, [userProfile, userRoleData]);

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      setError("");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to login with Google.");
    }
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const benefitsArray = productForm.benefits.split(",").map(b => b.trim()).filter(b => b !== "");
    
    const productData = {
      ...productForm,
      benefits: benefitsArray,
    };

    try {
      if (editingProduct) {
        await updateDoc(doc(db, "products", editingProduct.id), productData);
      } else {
        await addDoc(collection(db, "products"), { ...productData, createdAt: Timestamp.now() });
      }

      setIsProductModalOpen(false);
      setEditingProduct(null);
      setProductForm({
        name: "",
        category: "agriculture",
        description: "",
        price: 0,
        image: "",
        benefits: "",
        results: ""
      });
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Error saving product. Check permissions.");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteDoc(doc(db, "products", id));
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) return;
    try {
      await deleteDoc(doc(db, "leads", id));
    } catch (error) {
      console.error("Error deleting lead:", error);
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      category: product.category,
      description: product.description,
      price: product.price,
      image: product.image || "",
      benefits: product.benefits.join(", "),
      results: product.results || ""
    });
    setIsProductModalOpen(true);
  };

  const handleUpdateUserStatus = async (uid: string, status: "approved" | "rejected") => {
    try {
      await updateDoc(doc(db, "users", uid), { status });
    } catch (err) {
      console.error("Error updating user status:", err);
      alert("Failed to update user status.");
    }
  };

  const handleSettingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingSetting) {
        await updateDoc(doc(db, "site_settings", editingSetting.id), {
          label: settingForm.label,
          value: settingForm.value,
          category: settingForm.category
        });
      } else {
        await setDoc(doc(db, "site_settings", settingForm.id.toLowerCase().replace(/\s+/g, '_')), {
          label: settingForm.label,
          value: settingForm.value,
          category: settingForm.category
        });
      }
      setIsSettingModalOpen(false);
      setEditingSetting(null);
      setSettingForm({ id: "", category: "global", label: "", value: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to save setting");
    }
  };

  const handleDeleteSetting = async (id: string) => {
    if (!window.confirm("Delete this setting?")) return;
    await deleteDoc(doc(db, "site_settings", id));
  };

  const handleSolutionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const featuresArray = solutionForm.features.split("\n").filter(f => f.trim() !== "");
    const data = {
      title: solutionForm.title,
      industry: solutionForm.industry,
      description: solutionForm.description,
      features: featuresArray
    };

    try {
      if (editingSolution) {
        await updateDoc(doc(db, "solutions", editingSolution.id), data);
      } else {
        await addDoc(collection(db, "solutions"), { ...data, createdAt: Timestamp.now() });
      }
      setIsSolutionModalOpen(false);
      setEditingSolution(null);
      setSolutionForm({ title: "", industry: "agriculture", description: "", features: "" });
    } catch (err) { console.error(err); alert("Failed to save solution"); }
  };

  const handleDeleteSolution = async (id: string) => {
    if (!window.confirm("Delete this solution?")) return;
    await deleteDoc(doc(db, "solutions", id));
  };

  const handleRoleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingRole) {
        await updateDoc(doc(db, "roles", editingRole.id), { name: roleForm.name, permissions: roleForm.permissions });
      } else {
        await setDoc(doc(db, "roles", roleForm.id.toLowerCase().replace(/\s+/g, '_')), { name: roleForm.name, permissions: roleForm.permissions });
      }
      setIsRoleModalOpen(false);
      setEditingRole(null);
      setRoleForm({ id: "", name: "", permissions: { can_manage_products: false, can_manage_leads: false, can_manage_users: false, can_manage_settings: false, can_manage_solutions: false }});
    } catch (err) { alert("Failed to save role"); console.error(err); }
  };

  const handleDeleteRole = async (id: string) => {
    if (!window.confirm("Delete this role? Users with this role might lose access entirely!")) return;
    await deleteDoc(doc(db, "roles", id));
  };

  const handleTeamSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      name: teamForm.name.trim(),
      role: teamForm.role.trim(),
      bio: teamForm.bio.trim(),
      photoUrl: teamForm.photoUrl.trim(),
      linkedinUrl: teamForm.linkedinUrl.trim(),
      order: Number(teamForm.order),
    };
    try {
      if (editingTeamMember) {
        await updateDoc(doc(db, "team", editingTeamMember.id), data);
      } else {
        await addDoc(collection(db, "team"), { ...data, createdAt: Timestamp.now() });
      }
      setIsTeamModalOpen(false);
      setEditingTeamMember(null);
      setTeamForm({ name: "", role: "", bio: "", photoUrl: "", linkedinUrl: "", order: 10 });
    } catch (err) {
      console.error(err);
      alert("Failed to save team member");
    }
  };

  const handleDeleteTeamMember = async (id: string) => {
    if (!window.confirm("Remove this team member from the public website?")) return;
    await deleteDoc(doc(db, "team", id));
  };

  if (authChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-light">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-light pt-20">
        <div className="max-w-md w-full p-8 bg-white rounded-3xl shadow-2xl text-center border border-primary/10">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <LayoutDashboard className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-3xl font-semibold text-text-main mb-4">Admin Access</h1>
          <p className="text-text-main/60 mb-8">
            Please sign in with your authorized Google account to access the dashboard.
          </p>
          <button
            onClick={handleGoogleLogin}
            className="w-full py-4 rounded-2xl bg-white border border-primary/20 text-text-main font-medium hover:bg-primary/5 transition-all flex items-center justify-center gap-3 shadow-sm"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
          {error && <p className="text-red-500 text-sm mt-4">{error}</p>}
        </div>
      </div>
    );
  }

  if (userProfile && userProfile.status === 'pending') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-light pt-20 px-4">
        <div className="max-w-md w-full p-8 bg-white rounded-3xl shadow-2xl text-center border border-primary/10">
          <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Loader2 className="w-10 h-10 text-yellow-600 animate-spin" />
          </div>
          <h1 className="text-2xl font-semibold text-text-main mb-4">Access Pending Approval</h1>
          <p className="text-text-main/60 mb-8">
            Welcome, {userProfile.displayName || userProfile.email}! Your account is currently under review by the super admin. You will gain access once approved.
          </p>
          <button
            onClick={() => logout()}
            className="w-full py-3 rounded-2xl bg-[#F8FAF9] border border-primary/10 text-text-main font-medium hover:bg-primary/5 transition-all text-sm"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  if (userProfile && userProfile.status === 'rejected') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-light pt-20 px-4">
        <div className="max-w-md w-full p-8 bg-white rounded-3xl shadow-2xl text-center border border-red-100">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <X className="w-10 h-10 text-red-600" />
          </div>
          <h1 className="text-2xl font-semibold text-text-main mb-4">Access Denied</h1>
          <p className="text-text-main/60 mb-8">
            Your access request to the administrative panel has been declined.
          </p>
          <button
            onClick={() => logout()}
            className="w-full py-3 rounded-2xl bg-[#F8FAF9] border border-primary/10 text-text-main font-medium hover:bg-primary/5 transition-all text-sm"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  if (!userProfile || userProfile.status !== 'approved' || !userRoleData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-light pt-20 px-4">
        <div className="max-w-md w-full p-8 bg-white rounded-3xl shadow-2xl text-center border border-primary/10">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
          </div>
          <h1 className="text-2xl font-semibold text-text-main mb-4">Initializing Security Realm</h1>
          <p className="text-text-main/60 mb-8">
            Verifying your identity and permissions...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF9] pt-24 pb-20">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-semibold text-text-main mb-2">Admin Dashboard</h1>
            <p className="text-text-main/60">Manage your connected platform modules natively</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-white border border-primary/10 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex flex-col items-center justify-center text-primary font-bold overflow-hidden border border-primary/20 p-0.5">
                {userProfile?.photoURL ? (
                  <img src={userProfile.photoURL} alt="avatar" className="w-full h-full rounded-full object-cover" />
                ) : (
                  <span className="text-xl">{user.email?.charAt(0).toUpperCase()}</span>
                )}
              </div>
              <div className="flex flex-col">
                <div className="text-sm font-semibold text-text-main max-w-[150px] truncate">{userProfile?.displayName || user.email}</div>
                <div className="text-[10px] text-primary font-bold tracking-wider flex items-center gap-1">
                  {userProfile?.role === 'super-admin' && <CheckCircle2 className="w-3 h-3 text-secondary" />}
                  {userRoleData?.name || userProfile?.role}
                </div>
              </div>
            </div>
            <button
              onClick={() => logout()}
              className="p-3 rounded-2xl bg-white border border-red-100 text-red-500 hover:bg-red-50 hover:border-red-200 transition-all shadow-sm"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-8">
          {userRoleData?.permissions.can_manage_products && (
            <button
              onClick={() => setActiveTab("products")}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all group",
                activeTab === "products"
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-white text-text-main/60 border border-primary/10 hover:bg-primary/5 hover:text-primary"
              )}
            >
              <Package className="w-5 h-5" />
              Products ({products.length})
            </button>
          )}

          {userRoleData?.permissions.can_manage_solutions && (
            <button
              onClick={() => setActiveTab("solutions")}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all group",
                activeTab === "solutions"
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-white text-text-main/60 border border-primary/10 hover:bg-primary/5 hover:text-primary"
              )}
            >
              <Briefcase className="w-5 h-5" />
              Solutions ({solutionsList.length})
            </button>
          )}

          {userRoleData?.permissions.can_manage_leads && (
            <button
              onClick={() => setActiveTab("leads")}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all group",
                activeTab === "leads"
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-white text-text-main/60 border border-primary/10 hover:bg-primary/5 hover:text-primary"
              )}
            >
              <MessageSquare className="w-5 h-5" />
              Leads ({leads.length})
            </button>
          )}

          {userRoleData?.permissions.can_manage_users && (
            <button
              onClick={() => setActiveTab("users")}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all group",
                activeTab === "users"
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-white text-text-main/60 border border-primary/10 hover:bg-primary/5 hover:text-primary"
              )}
            >
              <Users className="w-5 h-5" />
              Accounts ({usersList.length})
            </button>
          )}

          {userRoleData?.permissions.can_manage_settings && (
            <button
              onClick={() => setActiveTab("settings")}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all group",
                activeTab === "settings"
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-white text-text-main/60 border border-primary/10 hover:bg-primary/5 hover:text-primary"
              )}
            >
              <Settings className="w-5 h-5" />
              Settings ({settingsList.length})
            </button>
          )}

          {userProfile?.role === 'super-admin' && (
            <button
              onClick={() => setActiveTab("roles")}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all group",
                activeTab === "roles"
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-white text-text-main/60 border border-primary/10 hover:bg-primary/5 hover:text-primary"
              )}
            >
              <ShieldAlert className="w-5 h-5" />
              Roles ({rolesList.length})
            </button>
          )}

          {userProfile?.role === 'super-admin' && (
            <button
              onClick={() => setActiveTab("team")}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all group",
                activeTab === "team"
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-white text-text-main/60 border border-primary/10 hover:bg-primary/5 hover:text-primary"
              )}
            >
              <UserCircle2 className="w-5 h-5" />
              Team ({teamList.length})
            </button>
          )}
        </div>

        {/* Content */}
        <div className="bg-white rounded-[2.5rem] border border-primary/10 shadow-xl overflow-hidden min-h-[600px]">
          {/* Default fallback route matching dynamic states */}
        {!userRoleData?.permissions.can_manage_products && activeTab === 'products' && (
           <div className="p-8 text-center text-text-main/40 mt-10">
             <LayoutDashboard className="w-16 h-16 opacity-50 mx-auto mb-4" />
             <p>Please select an available module from the tabs above.</p>
           </div>
        )}

        {activeTab === "products" && userRoleData?.permissions.can_manage_products && (
            <div className="p-4 sm:p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-semibold text-text-main">Product Inventory</h2>
                <button
                  onClick={() => {
                    setEditingProduct(null);
                    setProductForm({
                      name: "",
                      category: "agriculture",
                      description: "",
                      price: 0,
                      image: "",
                      benefits: "",
                      results: ""
                    });
                    setIsProductModalOpen(true);
                  }}
                  className="flex items-center gap-2 px-4 sm:px-6 py-3 rounded-2xl bg-secondary text-text-main font-medium hover:bg-secondary/90 transition-all shadow-lg shadow-secondary/20 text-sm sm:text-base"
                >
                  <Plus className="w-5 h-5" />
                  Add Product
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div key={product.id} className="group relative bg-[#F8FAF9] rounded-3xl p-6 border border-primary/5 hover:border-primary/20 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                        {product.category}
                      </div>
                      <div className="flex items-center gap-2 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleEditProduct(product)}
                          className="p-2 rounded-xl bg-white text-primary hover:bg-primary hover:text-white transition-all shadow-sm border border-primary/10"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="p-2 rounded-xl bg-white text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm border border-red-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-text-main mb-2">{product.name}</h3>
                    <p className="text-sm text-text-main/60 line-clamp-2 mb-4">{product.description}</p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-primary/5">
                      <span className="text-lg font-bold text-primary">Rs.{product.price || 0}</span>
                      <span className="text-xs text-text-main/40">
                        {product.createdAt?.toDate ? product.createdAt.toDate().toLocaleDateString() : 'Just now'}
                      </span>
                    </div>
                  </div>
                ))}
                {products.length === 0 && (
                  <div className="col-span-full py-20 text-center">
                    <Package className="w-16 h-16 text-primary/20 mx-auto mb-4" />
                    <p className="text-text-main/40">No products found. Add your first product to get started.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "leads" && userRoleData?.permissions.can_manage_leads && (
            <div className="p-4 sm:p-8">
              <h2 className="text-2xl font-semibold text-text-main mb-8">Inbound Leads</h2>
              <div className="space-y-4">
                {leads.map((lead) => (
                  <div key={lead.id} className="bg-[#F8FAF9] rounded-3xl p-6 sm:p-8 border border-primary/5 hover:border-primary/20 transition-all relative group">
                    <button 
                         onClick={() => handleDeleteLead(lead.id)}
                         className="absolute top-6 right-6 p-2 rounded-xl bg-white text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm border border-red-100 sm:opacity-0 group-hover:opacity-100"
                      >
                         <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6 pr-12">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold text-text-main">{lead.name}</h3>
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                            lead.type === 'partner' ? "bg-secondary text-text-main" : "bg-primary/10 text-primary"
                          )}>
                            {lead.type || 'contact'}
                          </span>
                        </div>
                        <div className="text-primary font-medium">{lead.email}</div>
                        {lead.company && <div className="text-sm text-text-main/60 mt-1"><span className="font-semibold">{lead.company}</span> {lead.location ? `• ${lead.location}` : ""}</div>}
                        {!lead.company && lead.location && <div className="text-sm text-text-main/60 mt-1">{lead.location}</div>}
                      </div>
                      <div className="text-sm text-text-main/40">
                        {lead.createdAt?.toDate ? lead.createdAt.toDate().toLocaleString() : 
                         lead.createdAt ? new Date(lead.createdAt).toLocaleString() : 'Just now'}
                      </div>
                    </div>
                    <div className="p-4 sm:p-6 rounded-2xl bg-white border border-primary/5 text-text-main/70 leading-relaxed italic">
                      "{lead.message}"
                    </div>
                  </div>
                ))}
                {leads.length === 0 && (
                  <div className="py-20 text-center">
                    <MessageSquare className="w-16 h-16 text-primary/20 mx-auto mb-4" />
                    <p className="text-text-main/40">No leads yet. They will appear here when customers contact you.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "users" && userRoleData?.permissions.can_manage_users && (
            <div className="p-4 sm:p-8">
              <h2 className="text-2xl font-semibold text-text-main mb-8">Account Management</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-primary/10 text-text-main/40 text-sm uppercase tracking-wider">
                      <th className="p-4 font-medium">User</th>
                      <th className="p-4 font-medium">Role</th>
                      <th className="p-4 font-medium">Joined</th>
                      <th className="p-4 font-medium">Status</th>
                      <th className="p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersList.map(u => (
                      <tr key={u.uid} className="border-b border-primary/5 hover:bg-[#F8FAF9] transition-colors relative group">
                        <td className="p-4">
                          <div className="font-medium text-text-main flex items-center gap-3">
                            {u.photoURL ? (
                              <img src={u.photoURL} alt="avatar" className="w-8 h-8 rounded-full" />
                            ) : (
                              <div className="w-8 h-8 bg-primary/10 rounded-full flex justify-center items-center text-primary text-xs font-bold">
                                {u.email.charAt(0).toUpperCase()}
                              </div>
                            )}
                            <div>
                                {u.displayName || u.email.split('@')[0]}
                                <div className="text-sm text-text-main/60">{u.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          {userProfile?.role === 'super-admin' && u.uid !== userProfile.uid ? (
                            <select
                              value={u.role}
                              onChange={async (e) => {
                                 await updateDoc(doc(db, "users", u.uid), { role: e.target.value });
                              }}
                              className="px-3 py-2 rounded-xl bg-white border border-primary/10 text-xs text-text-main shadow-sm"
                            >
                               <option value="pending">No Role</option>
                               <option value="super-admin">Super Admin</option>
                               {rolesList.map(r => (
                                 <option key={r.id} value={r.id}>{r.name}</option>
                               ))}
                            </select>
                          ) : (
                             <span className={cn(
                                "px-2 py-1 rounded-full text-xs font-medium",
                                u.role === 'super-admin' ? "bg-primary/10 text-primary font-bold" : "bg-gray-100 text-gray-600"
                             )}>
                                {u.role}
                             </span>
                          )}
                        </td>
                        <td className="p-4 text-sm text-text-main/60">
                           {u.createdAt?.toDate ? u.createdAt.toDate().toLocaleDateString() : 'N/A'}
                        </td>
                        <td className="p-4">
                           <span className={cn(
                              "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                              u.status === 'approved' ? 'bg-green-100 text-green-700' :
                              u.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-red-100 text-red-700'
                           )}>
                              {u.status}
                           </span>
                        </td>
                        <td className="p-4">
                          {u.uid !== userProfile?.uid && u.status !== 'approved' && (
                             <button
                               onClick={() => handleUpdateUserStatus(u.uid, 'approved')}
                               className="px-3 py-1.5 bg-green-500 text-white text-xs rounded-lg hover:bg-green-600 transition-colors mr-2 shadow-sm"
                             >
                               Approve
                             </button>
                          )}
                          {u.uid !== userProfile?.uid && u.status !== 'rejected' && (
                             <button
                               onClick={() => handleUpdateUserStatus(u.uid, 'rejected')}
                               className="px-3 py-1.5 bg-red-100 text-red-600 text-xs rounded-lg hover:bg-red-200 transition-colors shadow-sm"
                             >
                               Reject
                             </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "settings" && userRoleData?.permissions.can_manage_settings && (
            <div className="p-4 sm:p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-semibold text-text-main">Global Parameters</h2>
                <button
                  onClick={() => {
                    setEditingSetting(null);
                    setSettingForm({ id: "", category: "global", label: "", value: "" });
                    setIsSettingModalOpen(true);
                  }}
                  className="flex items-center gap-2 px-4 sm:px-6 py-3 rounded-2xl bg-secondary text-text-main font-medium hover:bg-secondary/90 transition-all shadow-lg shadow-secondary/20 text-sm sm:text-base"
                >
                  <Plus className="w-5 h-5" />
                  Add Variable
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {settingsList.map((setting) => (
                  <div key={setting.id} className="group relative bg-[#F8FAF9] rounded-3xl p-6 border border-primary/5 hover:border-primary/20 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                        {setting.category}
                      </div>
                      <div className="flex items-center gap-2 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => {
                            setEditingSetting(setting);
                            setSettingForm(setting);
                            setIsSettingModalOpen(true);
                          }}
                          className="p-2 rounded-xl bg-white text-primary hover:bg-primary hover:text-white transition-all shadow-sm border border-primary/10"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteSetting(setting.id)}
                          className="p-2 rounded-xl bg-white text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm border border-red-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="text-sm font-medium text-text-main/60 mb-2">{setting.label} ({setting.id})</div>
                    <h3 className="text-2xl font-bold text-primary">{setting.value}</h3>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "solutions" && userRoleData?.permissions.can_manage_solutions && (
            <div className="p-4 sm:p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-semibold text-text-main">Solutions Registry</h2>
                <button
                  onClick={() => {
                    setEditingSolution(null);
                    setSolutionForm({ title: "", industry: "agriculture", description: "", features: "" });
                    setIsSolutionModalOpen(true);
                  }}
                  className="flex items-center gap-2 px-4 sm:px-6 py-3 rounded-2xl bg-secondary text-text-main font-medium hover:bg-secondary/90 transition-all shadow-lg shadow-secondary/20 text-sm sm:text-base"
                >
                  <Plus className="w-5 h-5" />
                  New Solution
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {solutionsList.map((sol) => (
                  <div key={sol.id} className="group bg-[#F8FAF9] rounded-3xl p-6 border border-primary/5 hover:border-primary/20 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider inline-block mb-2">
                          {sol.industry}
                        </div>
                        <h3 className="text-xl font-bold text-text-main">{sol.title}</h3>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => { setEditingSolution(sol); setSolutionForm({ title: sol.title, industry: sol.industry, description: sol.description, features: (sol.features || []).join("\n") }); setIsSolutionModalOpen(true); }} className="p-2 bg-white text-primary rounded-xl shadow-sm hover:bg-primary hover:text-white"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => handleDeleteSolution(sol.id)} className="p-2 bg-white text-red-500 rounded-xl shadow-sm hover:bg-red-500 hover:text-white"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                    <p className="text-sm text-text-main/70 mb-4">{sol.description}</p>
                    <ul className="space-y-2">
                      {(sol.features || []).slice(0, 3).map((f, i) => (
                        <li key={i} className="flex gap-2 text-xs text-text-main/60 bg-white px-3 py-2 rounded-lg border border-primary/5">
                          <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0" /> {f}
                        </li>
                      ))}
                      {(sol.features?.length || 0) > 3 && <li className="text-xs font-semibold text-primary ml-2">+{sol.features.length - 3} more features</li>}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "roles" && userProfile?.role === "super-admin" && (
            <div className="p-4 sm:p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-semibold text-text-main">Role & Permission Matrix</h2>
                <button
                  onClick={() => {
                    setEditingRole(null);
                    setRoleForm({ id: "", name: "", permissions: { can_manage_products: false, can_manage_leads: false, can_manage_users: false, can_manage_settings: false, can_manage_solutions: false }});
                    setIsRoleModalOpen(true);
                  }}
                  className="flex items-center gap-2 px-4 sm:px-6 py-3 rounded-2xl bg-secondary text-text-main font-medium hover:bg-secondary/90 transition-all shadow-lg shadow-secondary/20 text-sm sm:text-base"
                >
                  <Plus className="w-5 h-5" />
                  New Role
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rolesList.map((role) => (
                  <div key={role.id} className="group relative bg-[#F8FAF9] rounded-3xl p-6 border border-primary/5 hover:border-primary/20 transition-all flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="text-xs text-text-main/40 font-mono mb-1">{role.id}</div>
                        <h3 className="text-xl font-bold text-text-main">{role.name}</h3>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => { setEditingRole(role); setRoleForm(role); setIsRoleModalOpen(true); }} className="p-2 bg-white text-primary rounded-xl shadow-sm hover:bg-primary hover:text-white"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => handleDeleteRole(role.id)} className="p-2 bg-white text-red-500 rounded-xl shadow-sm hover:bg-red-500 hover:text-white"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs">
                      {Object.entries(role.permissions).filter(([_, val]) => val).map(([key]) => (
                        <span key={key} className="px-2 py-1 bg-green-100 text-green-700 rounded-lg">{key.replace('can_manage_', '')}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Team Management Tab */}
          {activeTab === "team" && userProfile?.role === "super-admin" && (
            <div className="p-4 sm:p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-semibold text-text-main">Team Management</h2>
                  <p className="text-sm text-text-main/50 mt-1">Members appear on the About page — sorted by hierarchy order (lowest first).</p>
                </div>
                <button
                  onClick={() => {
                    setEditingTeamMember(null);
                    setTeamForm({ name: "", role: "", bio: "", photoUrl: "", linkedinUrl: "", order: 10 });
                    setIsTeamModalOpen(true);
                  }}
                  className="flex items-center gap-2 px-4 sm:px-6 py-3 rounded-2xl bg-secondary text-text-main font-medium hover:bg-secondary/90 transition-all shadow-lg shadow-secondary/20 text-sm sm:text-base"
                >
                  <Plus className="w-5 h-5" />
                  Add Member
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teamList.map((member) => (
                  <div key={member.id} className="group relative bg-[#F8FAF9] rounded-3xl p-6 border border-primary/5 hover:border-primary/20 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider">
                        #{member.order}
                      </span>
                      <div className="flex items-center gap-2 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => {
                            setEditingTeamMember(member);
                            setTeamForm({ name: member.name, role: member.role, bio: member.bio, photoUrl: member.photoUrl, linkedinUrl: member.linkedinUrl || "", order: member.order });
                            setIsTeamModalOpen(true);
                          }}
                          className="p-2 rounded-xl bg-white text-primary hover:bg-primary hover:text-white transition-all shadow-sm border border-primary/10"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteTeamMember(member.id)}
                          className="p-2 rounded-xl bg-white text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm border border-red-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mb-4">
                      {member.photoUrl ? (
                        <img src={member.photoUrl} alt={member.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-md flex-shrink-0" />
                      ) : (
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Users className="w-8 h-8 text-primary/40" />
                        </div>
                      )}
                      <div>
                        <h3 className="text-lg font-semibold text-text-main">{member.name}</h3>
                        <p className="text-sm text-primary font-medium">{member.role}</p>
                      </div>
                    </div>
                    {member.bio && <p className="text-sm text-text-main/60 line-clamp-2 mb-3">{member.bio}</p>}
                    {member.linkedinUrl && (
                      <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-secondary hover:underline">LinkedIn ↗</a>
                    )}
                  </div>
                ))}
                {teamList.length === 0 && (
                  <div className="col-span-full py-20 text-center">
                    <UserCircle2 className="w-16 h-16 text-primary/20 mx-auto mb-4" />
                    <p className="text-text-main/40">No team members yet. Add your first member to display them on the About page.</p>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {isProductModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 mt-16 sm:mt-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsProductModalOpen(false)}
              className="absolute inset-0 bg-text-main/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-6 sm:p-8 border-b border-primary/5 flex flex-shrink-0 items-center justify-between bg-[#F8FAF9]">
                <h3 className="text-xl sm:text-2xl font-semibold text-text-main">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h3>
                <button
                  onClick={() => setIsProductModalOpen(false)}
                  className="p-2 rounded-xl hover:bg-white transition-all text-text-main/40"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <form onSubmit={handleProductSubmit} className="p-6 sm:p-8 overflow-y-auto max-h-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-main uppercase tracking-wider">Product Name</label>
                    <input
                      required
                      type="text"
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      className="w-full px-5 py-3 rounded-xl bg-[#F8FAF9] border border-primary/10 focus:border-primary focus:outline-none transition-all"
                      placeholder="e.g. AgriBoost Pro"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-main uppercase tracking-wider">Category</label>
                    <select
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      className="w-full px-5 py-3 rounded-xl bg-[#F8FAF9] border border-primary/10 focus:border-primary focus:outline-none transition-all"
                    >
                      <option value="agriculture">Agriculture</option>
                      <option value="waste">Waste Management</option>
                      <option value="industrial">Industrial</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-main uppercase tracking-wider">Price (Rs.)</label>
                    <input
                      required
                      type="number"
                      value={productForm.price || ''}
                      onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                      className="w-full px-5 py-3 rounded-xl bg-[#F8FAF9] border border-primary/10 focus:border-primary focus:outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-main uppercase tracking-wider">Image URL</label>
                    <input
                      type="text"
                      value={productForm.image}
                      onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                      className="w-full px-5 py-3 rounded-xl bg-[#F8FAF9] border border-primary/10 focus:border-primary focus:outline-none transition-all"
                      placeholder="https://..."
                    />
                  </div>
                </div>
                <div className="space-y-2 mb-6">
                  <label className="text-sm font-bold text-text-main uppercase tracking-wider">Description</label>
                  <textarea
                    required
                    rows={3}
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    className="w-full px-5 py-3 rounded-xl bg-[#F8FAF9] border border-primary/10 focus:border-primary focus:outline-none transition-all resize-none"
                    placeholder="Brief overview of the product..."
                  />
                </div>
                <div className="space-y-2 mb-6">
                  <label className="text-sm font-bold text-text-main uppercase tracking-wider">Benefits (comma separated)</label>
                  <input
                    type="text"
                    value={productForm.benefits}
                    onChange={(e) => setProductForm({ ...productForm, benefits: e.target.value })}
                    className="w-full px-5 py-3 rounded-xl bg-[#F8FAF9] border border-primary/10 focus:border-primary focus:outline-none transition-all"
                    placeholder="e.g. Boosts yields, Restores soil, Natural"
                  />
                </div>
                <div className="space-y-2 mb-8">
                  <label className="text-sm font-bold text-text-main uppercase tracking-wider">Key Results</label>
                  <input
                    type="text"
                    value={productForm.results}
                    onChange={(e) => setProductForm({ ...productForm, results: e.target.value })}
                    className="w-full px-5 py-3 rounded-xl bg-[#F8FAF9] border border-primary/10 focus:border-primary focus:outline-none transition-all"
                    placeholder="e.g. 45% input reduction"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                  <button
                    type="button"
                    onClick={() => setIsProductModalOpen(false)}
                    className="w-full py-4 rounded-2xl bg-white border border-primary/10 text-text-main font-medium hover:bg-primary/5 transition-all order-2 sm:order-1"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-primary text-white font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 order-1 sm:order-2"
                  >
                    {editingProduct ? "Update Product" : "Save Product"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Setting Modal */}
      <AnimatePresence>
        {isSettingModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsSettingModalOpen(false)} className="absolute inset-0 bg-text-main/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl p-6 sm:p-8">
              <h3 className="text-xl font-semibold mb-6">{editingSetting ? "Edit Variable" : "New Variable"}</h3>
              <form onSubmit={handleSettingSubmit}>
                 <div className="space-y-4 mb-8">
                   {!editingSetting && (
                     <div>
                       <label className="text-sm font-bold uppercase text-text-main/70">ID Key (e.g. 'global_wheat')</label>
                       <input required type="text" value={settingForm.id} onChange={e => setSettingForm({...settingForm, id: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1" />
                     </div>
                   )}
                   <div>
                     <label className="text-sm font-bold uppercase text-text-main/70">Label</label>
                     <input required type="text" value={settingForm.label} onChange={e => setSettingForm({...settingForm, label: e.target.value})} placeholder="e.g. Yield Increase" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1" />
                   </div>
                   <div>
                     <label className="text-sm font-bold uppercase text-text-main/70">Value</label>
                     <input required type="text" value={settingForm.value} onChange={e => setSettingForm({...settingForm, value: e.target.value})} placeholder="e.g. 50%" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1" />
                   </div>
                   <div>
                     <label className="text-sm font-bold uppercase text-text-main/70">Category</label>
                     <select value={settingForm.category} onChange={e => setSettingForm({...settingForm, category: e.target.value as any})} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1">
                       <option value="global">Global</option>
                       <option value="agriculture">Agriculture</option>
                       <option value="waste_management">Waste Management</option>
                     </select>
                   </div>
                 </div>
                 <div className="flex flex-row gap-4">
                   <button type="submit" className="flex-1 py-3 bg-primary text-white rounded-xl font-semibold">Save</button>
                   <button type="button" onClick={() => setIsSettingModalOpen(false)} className="px-6 py-3 bg-gray-100 rounded-xl">Cancel</button>
                 </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Solution Modal */}
      <AnimatePresence>
        {isSolutionModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsSolutionModalOpen(false)} className="absolute inset-0 bg-text-main/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl p-6 sm:p-8 flex flex-col max-h-[90vh]">
              <h3 className="text-xl font-semibold mb-6 flex-shrink-0">{editingSolution ? "Edit Solution" : "New Solution"}</h3>
              <form onSubmit={handleSolutionSubmit} className="overflow-y-auto">
                 <div className="space-y-4 mb-6">
                   <div>
                     <label className="text-sm font-bold uppercase text-text-main/70">Title</label>
                     <input required type="text" value={solutionForm.title} onChange={e => setSolutionForm({...solutionForm, title: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1" />
                   </div>
                   <div>
                     <label className="text-sm font-bold uppercase text-text-main/70">Industry</label>
                     <select value={solutionForm.industry} onChange={e => setSolutionForm({...solutionForm, industry: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1">
                       <option value="agriculture">Agriculture</option>
                       <option value="waste_management">Waste Management</option>
                       <option value="industrial">Industrial</option>
                     </select>
                   </div>
                   <div>
                     <label className="text-sm font-bold uppercase text-text-main/70">Description</label>
                     <textarea required rows={3} value={solutionForm.description} onChange={e => setSolutionForm({...solutionForm, description: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1 resize-none" />
                   </div>
                   <div>
                     <label className="text-sm font-bold uppercase text-text-main/70 flex items-center gap-2">Features <span className="text-[10px] bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full normal-case">One per line</span></label>
                     <textarea required rows={5} value={solutionForm.features} onChange={e => setSolutionForm({...solutionForm, features: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1 resize-none font-mono text-sm leading-relaxed" placeholder="Process waste 85% faster...&#10;Complete odor elimination..." />
                   </div>
                 </div>
                 <div className="flex flex-row gap-4 mt-6">
                   <button type="submit" className="flex-1 py-4 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">Save Solution</button>
                   <button type="button" onClick={() => setIsSolutionModalOpen(false)} className="px-8 py-4 bg-gray-100 rounded-xl font-medium hover:bg-gray-200 transition-colors">Cancel</button>
                 </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Role Modal */}
      <AnimatePresence>
        {isRoleModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsRoleModalOpen(false)} className="absolute inset-0 bg-text-main/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl p-6 sm:p-8">
              <h3 className="text-xl font-semibold mb-6">{editingRole ? "Edit Role" : "New Role"}</h3>
              <form onSubmit={handleRoleSubmit}>
                 <div className="space-y-4 mb-8">
                   {!editingRole && (
                     <div>
                       <label className="text-sm font-bold uppercase text-text-main/70">Role ID (e.g. 'content_editor')</label>
                       <input required type="text" value={roleForm.id} onChange={e => setRoleForm({...roleForm, id: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1" />
                     </div>
                   )}
                   <div>
                     <label className="text-sm font-bold uppercase text-text-main/70">Display Name</label>
                     <input required type="text" value={roleForm.name} onChange={e => setRoleForm({...roleForm, name: e.target.value})} placeholder="e.g. Content Editor" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1" />
                   </div>

                   <div className="mt-6">
                      <label className="text-sm font-bold uppercase text-text-main/70 mb-2 block">Permissions</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                        {Object.keys(roleForm.permissions).map((permKey) => (
                           <label key={permKey} className="flex items-center gap-3 cursor-pointer group">
                             <div className="relative flex items-center justify-center">
                               <input type="checkbox" className="peer w-5 h-5 appearance-none rounded border-2 border-gray-300 checked:bg-primary checked:border-primary transition-all cursor-pointer"
                                 checked={roleForm.permissions[permKey as keyof typeof roleForm.permissions]}
                                 onChange={(e) => setRoleForm({...roleForm, permissions: {...roleForm.permissions, [permKey]: e.target.checked}})}
                               />
                               <CheckCircle2 className="w-3 h-3 text-white absolute opacity-0 peer-checked:opacity-100 pointer-events-none" />
                             </div>
                             <span className="text-sm font-medium text-text-main/80 select-none group-hover:text-primary transition-colors">
                               {permKey.replace('can_manage_', '').replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
                             </span>
                           </label>
                        ))}
                      </div>
                   </div>
                 </div>
                 <div className="flex flex-row gap-4">
                   <button type="submit" className="flex-1 py-3 bg-primary text-white rounded-xl font-semibold">Save Role</button>
                   <button type="button" onClick={() => setIsRoleModalOpen(false)} className="px-6 py-3 bg-gray-100 rounded-xl">Cancel</button>
                 </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Team Member Modal */}
      <AnimatePresence>
        {isTeamModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsTeamModalOpen(false)} className="absolute inset-0 bg-text-main/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              <div className="p-6 sm:p-8 border-b border-primary/5 flex flex-shrink-0 items-center justify-between bg-[#F8FAF9]">
                <h3 className="text-xl font-semibold text-text-main">{editingTeamMember ? "Edit Team Member" : "Add Team Member"}</h3>
                <button onClick={() => setIsTeamModalOpen(false)} className="p-2 rounded-xl hover:bg-white transition-all text-text-main/40"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleTeamSubmit} className="p-6 sm:p-8 overflow-y-auto">
                {teamForm.photoUrl && (
                  <div className="flex justify-center mb-6">
                    <img src={teamForm.photoUrl} alt="Preview" className="w-24 h-24 rounded-2xl object-cover border-2 border-primary/20 shadow-md" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
                  </div>
                )}
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-sm font-bold uppercase text-text-main/70">Photo URL</label>
                    <input type="url" value={teamForm.photoUrl} onChange={e => setTeamForm({...teamForm, photoUrl: e.target.value})} placeholder="https://example.com/photo.jpg" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1 focus:border-primary focus:outline-none transition-all" />
                    <p className="text-xs text-text-main/40 mt-1">Paste a direct image URL. Square photos work best.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-bold uppercase text-text-main/70">Full Name *</label>
                      <input required type="text" value={teamForm.name} onChange={e => setTeamForm({...teamForm, name: e.target.value})} placeholder="e.g. Harindu Perera" maxLength={100} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1 focus:border-primary focus:outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-sm font-bold uppercase text-text-main/70">Role / Title *</label>
                      <input required type="text" value={teamForm.role} onChange={e => setTeamForm({...teamForm, role: e.target.value})} placeholder="e.g. CEO" maxLength={100} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1 focus:border-primary focus:outline-none transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold uppercase text-text-main/70">Bio / Description</label>
                    <textarea rows={3} value={teamForm.bio} onChange={e => setTeamForm({...teamForm, bio: e.target.value})} placeholder="Brief description of this person's role and expertise..." maxLength={500} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1 focus:border-primary focus:outline-none transition-all resize-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-bold uppercase text-text-main/70">LinkedIn URL</label>
                      <input type="url" value={teamForm.linkedinUrl} onChange={e => setTeamForm({...teamForm, linkedinUrl: e.target.value})} placeholder="https://linkedin.com/in/..." className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1 focus:border-primary focus:outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-sm font-bold uppercase text-text-main/70">Hierarchy Order *</label>
                      <input required type="number" min={1} max={999} value={teamForm.order} onChange={e => setTeamForm({...teamForm, order: parseInt(e.target.value) || 10})} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 mt-1 focus:border-primary focus:outline-none transition-all" />
                      <p className="text-xs text-text-main/40 mt-1">1 = top of hierarchy (CEO=1, CTO=2, etc.)</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-row gap-4">
                  <button type="submit" className="flex-1 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                    {editingTeamMember ? "Update Member" : "Add Member"}
                  </button>
                  <button type="button" onClick={() => setIsTeamModalOpen(false)} className="px-6 py-3 bg-gray-100 rounded-xl font-medium hover:bg-gray-200 transition-colors">Cancel</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
