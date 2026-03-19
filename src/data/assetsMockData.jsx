const categories = ['Laptop', 'Mobile', 'Furniture', 'Software License', 'Printer', 'Monitor', 'Tablet', 'Networking'];
const statuses = ['Assigned', 'Available', 'Under Maintenance', 'Retired'];
const conditions = ['Excellent', 'Good', 'Fair', 'Poor'];
const baseAssets = [
  { name: 'Dell XPS 15', category: 'Laptop', price: 120000 },
  { name: 'MacBook Pro 16"', category: 'Laptop', price: 210000 },
  { name: 'ThinkPad T14', category: 'Laptop', price: 95000 },
  { name: 'iPhone 15 Pro', category: 'Mobile', price: 134900 },
  { name: 'Samsung Galaxy S24', category: 'Mobile', price: 110000 },
  { name: 'Office Chair Executive', category: 'Furniture', price: 15000 },
  { name: 'Ergonomic Desk', category: 'Furniture', price: 25000 },
  { name: 'Microsoft Office 365', category: 'Software License', price: 12000 },
  { name: 'Adobe Creative Cloud', category: 'Software License', price: 65000 },
  { name: 'HP LaserJet Pro', category: 'Printer', price: 32000 },
  { name: 'Dell UltraSharp 27"', category: 'Monitor', price: 42000 },
  { name: 'iPad Pro 12.9"', category: 'Tablet', price: 115000 },
  { name: 'Cisco Router', category: 'Networking', price: 85000 },
];
const names = ['Priya Sharma', 'Rajesh Verma', 'Amit Patel', 'Suresh Das', 'Anita Singh', 'Ravi Kumar', 'Sneha Gupta', 'Vikram Singh', 'Neha Reddy', 'Rahul Desai'];
const depts = ['IT Department', 'HR Department', 'Sales Team', 'Marketing', 'Finance'];

export const generateMockAssets = (count) => {
  const assets = [];
  for (let i = 1; i <= count; i++) {
    const base = baseAssets[Math.floor(Math.random() * baseAssets.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const condition = conditions[Math.floor(Math.random() * conditions.length)];
    
    let assignedTo = null;
    if (status === 'Assigned') {
      assignedTo = Math.random() > 0.3 ? names[Math.floor(Math.random() * names.length)] : depts[Math.floor(Math.random() * depts.length)];
    }

    let val = base.price;
    if (condition === 'Good') val *= 0.8;
    if (condition === 'Fair') val *= 0.6;
    if (condition === 'Poor') val *= 0.4;
    
    const formattedValue = new Intl.NumberFormat('en-IN').format(Math.round(val));
    const prefix = base.category.substring(0, 3).toUpperCase();
    
    assets.push({
      id: `AST${String(i).padStart(3, '0')}`,
      name: base.name,
      assignedTo: assignedTo,
      category: base.category,
      serial: `${prefix}-2024-${String(i).padStart(3, '0')}`,
      status: status,
      condition: condition,
      value: formattedValue
    });
  }
  return assets;
};

export const mockAssetsList = generateMockAssets(60);

export const generateMockActivity = (assets) => {
  const activities = [];
  const times = ['2 hours ago', '5 hours ago', 'Yesterday', '2 days ago', 'Last week'];
  
  const assignedAssets = assets.filter(a => a.status === 'Assigned');
  if (assignedAssets.length > 0) {
    const a1 = assignedAssets[0];
    activities.push({ id: 1, message: `${a1.name} assigned to ${a1.assignedTo}`, time: times[0], iconRef: 'CheckCircle', color: 'primary' });
  }

  const maintenanceAssets = assets.filter(a => a.status === 'Under Maintenance');
  if (maintenanceAssets.length > 0) {
    const a2 = maintenanceAssets[0];
    activities.push({ id: 2, message: `${a2.name} sent for maintenance`, time: times[1], iconRef: 'Tools', color: 'warning' });
  }

  const availableAssets = assets.filter(a => a.status === 'Available');
  if (availableAssets.length > 0) {
    const a3 = availableAssets[0];
    activities.push({ id: 3, message: `${a3.name} status changed to Available`, time: times[2], iconRef: 'CheckCircle', color: 'success' });
  }

  const poorAssets = assets.filter(a => a.condition === 'Poor');
  if (poorAssets.length > 0) {
    activities.push({ id: 4, message: `Reported condition issue with ${poorAssets.length} assets`, time: times[3], iconRef: 'ExclamationTriangle', color: 'danger' });
  }

  return activities;
};

export const mockActivityList = generateMockActivity(mockAssetsList);
