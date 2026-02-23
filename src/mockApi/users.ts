import type { User } from '@/types';
import type { Role } from '@/types';

/** d1=Engineering, d2=Product, d3=Sales, d4=HR */
const D = { eng: 'd1', product: 'd2', sales: 'd3', hr: 'd4' } as const;

function u(
  id: string,
  name: string,
  email: string,
  jobTitle: string,
  role: Role,
  dept: string
): User {
  return { id, name, email, jobTitle, role, departmentId: dept };
}

export const mockUsers: User[] = [
  u('leena.adabala', 'Adabala Leena Pranava Lakshmi', 'leena.adabala@gamyam.co', 'Program Manager', 'EMPLOYEE', D.product),
  u('aditya.vegirouthu', 'Aditya Vegirouthu', 'aditya.vegirouthu@gamyam.co', 'Data Analyst', 'EMPLOYEE', D.product),
  u('ajay.malisetti', 'Ajay Malisetti', 'ajay.malisetti@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('akshay.sharma', 'Akshay Kumar Sharma', 'akshay.sharma@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('sowjanya.allu', 'Allu Bhanu Ganga Sowjanya', 'sowjanya.allu@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('atul.sharma', 'Atul Kumar Sharma', 'atul.sharma@gamyam.co', 'Senior Software Developer', 'EMPLOYEE', D.eng),
  u('sasank.balla', 'Balla Sasank', 'sasank.balla@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('vinay.bonam', 'Bonam Vinay Bhaskar', 'vinay.bonam@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('chaitanya.dude', 'Chaitanya Dude', 'chaitanya.dude@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('chandrakala.tirumalla', 'Chandrakala Tirumalla', 'chandrakala.tirumalla@gamyam.co', 'Senior Project Manager', 'MANAGER', D.product),
  u('charan.gubbala', 'Charan Gubbala', 'charan.gubbala@gamyam.co', 'Associate Software Engineer Intern', 'EMPLOYEE', D.eng),
  u('gireesh.chennuri', 'Chennuri Gireesh', 'gireesh.chennuri@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('satish.chikkala', 'Chikkala Satyanarayana Murthy', 'satish.chikkala@gamyam.co', 'UI/UX Designer', 'EMPLOYEE', D.eng),
  u('deepika.patlolla', 'Deepika Patlolla', 'deepika.patlolla@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('priya.desamsetti', 'Devi Sri Priya Desamsetti', 'priya.desamsetti@gamyam.co', 'Intern', 'EMPLOYEE', D.eng),
  u('tejaswi.balla', 'Divya Tejaswi Balla', 'tejaswi.balla@gamyam.co', 'Intern', 'EMPLOYEE', D.eng),
  u('gayathri.parepalli', 'Gayathri Parepalli', 'gayathri.parepalli@gamyam.co', 'Senior Software Engineer', 'EMPLOYEE', D.eng),
  u('aditya.godi', 'Godi Aditya Krishna Sai', 'aditya.godi@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('dinesh.gonti', 'Gonti Dinesh', 'dinesh.gonti@gamyam.co', 'Senior Program Manager', 'EMPLOYEE', D.product),
  u('rithesh.gonti', 'Gonti Rithesh', 'rithesh.gonti@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('gowtham.gavara', 'Gowtham Kumar Gavara', 'gowtham.gavara@gamyam.co', 'Senior Software Developer', 'EMPLOYEE', D.eng),
  u('raju.hadole', 'Hadole Raju', 'raju.hadole@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('jatin.khanna', 'Jatin Khanna', 'jatin.khanna@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('ganesh.jakkampudi', 'Jaya Venkata Ganesh Jakkampudi', 'ganesh.jakkampudi@gamyam.co', 'Associate Software Engineer Intern', 'EMPLOYEE', D.eng),
  u('akash.kalakuntla', 'Kalakuntla Akash', 'akash.kalakuntla@gamyam.co', 'Senior Software Engineer', 'MANAGER', D.eng),
  u('kameswari.vepada', 'Kameswari Vepada', 'kameswari.vepada@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('pavan.kapisetti', 'Kapisetti Kodanda Rama Krishna Sai Pavan', 'pavan.kapisetti@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('tejavenkat.kundem', 'Kundem Teja Venkat', 'tejavenkat.kundem@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('abhinash.bokka', 'Lakshmi Sri Abhinash Bokka', 'abhinash.bokka@gamyam.co', 'Intern', 'EMPLOYEE', D.eng),
  u('satya.maddimsetti', 'Maddimsetti Satya', 'satya.maddimsetti@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('chethan.maddirevula', 'Maddirevula Chethan Sai Reddy', 'chethan.maddirevula@gamyam.co', 'Senior Software Engineer', 'EMPLOYEE', D.eng),
  u('madhavavenkat.kadali', 'Madhava Venkat Kadali', 'madhavavenkat.kadali@gamyam.co', 'Senior Software Engineer', 'MANAGER', D.eng),
  u('madhuri.doddipatla', 'Madhuri Doddipatla', 'madhuri.doddipatla@gamyam.co', 'Talent Acquisition Specialist', 'HR_ADMIN', D.hr),
  u('joyce.make', 'Make Joyce Marylin Victoria', 'joyce.make@gamyam.co', 'Talent Acquisition Specialist', 'EMPLOYEE', D.hr),
  u('maniveer.adabala', 'Maniveer Adabala', 'maniveer.adabala@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('chandrika.marreddi', 'Marreddi Surya Rama Chandrika', 'chandrika.marreddi@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('mazhar.iqbal', 'Mazhar Iqbal Siddiquee', 'mazhar.iqbal@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('meena.rangari', 'Meena', 'meena.rangari@gamyam.co', 'Senior Software Engineer', 'EMPLOYEE', D.eng),
  u('mohana.ponnamanda', 'Mohana Sai Ponnamanda', 'mohana.ponnamanda@gamyam.co', 'Software Developer Intern', 'EMPLOYEE', D.eng),
  u('balaji.naga', 'Naga Balaji Nagendra', 'balaji.naga@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('hanumantha.kattamuri', 'Naga Hanumantha Rao Kattamuri', 'hanumantha.kattamuri@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('prem.mallela', 'Naga Venkata Sai Prem Mallela', 'prem.mallela@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('saisree.nakka', 'Nakka Jyothi Naga Sai Sree', 'saisree.nakka@gamyam.co', 'Program Manager', 'MANAGER', D.product),
  u('kalyan.nakka', 'Nakka Kannaka Durga Pavan Kalyan', 'kalyan.nakka@gamyam.co', 'Admin', 'EMPLOYEE', D.hr),
  u('swamy.gutala', 'Narasimha Swamy Gutala', 'swamy.gutala@gamyam.co', 'Admin', 'EMPLOYEE', D.hr),
  u('rithish.patlolla', 'Patlolla Rithish Reddy', 'rithish.patlolla@gamyam.co', 'Senior Software Engineer', 'EMPLOYEE', D.eng),
  u('pavani.kadali', 'Pavani Kadali', 'pavani.kadali@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('santhoshi.mutyala', 'Pooja Venkata Santhoshi Mutyala', 'santhoshi.mutyala@gamyam.co', 'Software Developer Intern', 'EMPLOYEE', D.eng),
  u('prasheeth.kakileti', 'Prasheeth Kakileti', 'prasheeth.kakileti@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('prudhvi.aadimolu', 'Prudhvi Sai Aadimolu', 'prudhvi.aadimolu@gamyam.co', 'Senior Software Developer', 'EMPLOYEE', D.eng),
  u('purna.kolla', 'Purna Kolla', 'purna.kolla@gamyam.co', 'Senior Software Developer', 'EMPLOYEE', D.eng),
  u('raghav', 'Raghavender Reddy', 'raghav@gamyam.co', 'CTO', 'EMPLOYEE', D.eng),
  u('rahul.rana', 'Rahul Rana', 'rahul.rana@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('rajesh.velisetti', 'Rajesh Velisetti', 'rajesh.velisetti@gamyam.com', 'Data Analyst', 'EMPLOYEE', D.product),
  u('ramesh.gogi', 'Ramesh Gogi', 'ramesh.gogi@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('teja.rameswarapu', 'Rameswarapu Teja', 'teja.rameswarapu@gamyam.co', 'Data Analyst', 'EMPLOYEE', D.product),
  u('bhavishya.reddy', 'Reddy Bhavishya', 'bhavishya.reddy@gamyam.co', 'Senior HR Manager', 'SUPER_ADMIN', D.hr),
  u('rithvik.kampati', 'Rithvik Kumar Reddy Kampati', 'rithvik.kampati@gamyam.co', 'Senior Software Engineer', 'EMPLOYEE', D.eng),
  u('rohit.boni', 'Rohit Boni', 'rohit.boni@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('ronak.deora', 'Ronak Deora', 'ronak.deora@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('sahithi.pamarthi', 'Sahithi Pamarthi', 'sahithi.pamarthi@gamyam.co', 'Talent Acquisition Specialist', 'EMPLOYEE', D.hr),
  u('praveen.znanam', 'Sai Praveen Znanam', 'praveen.znanam@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('roshan.neelam', 'Sai Roshan Neelam', 'roshan.neelam@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('tharun.maram', 'Sai Tharun Maram', 'tharun.maram@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('srivalli.salmela', 'Salmela Srivalli', 'srivalli.salmela@gamyam.co', 'Senior Software Engineer', 'EMPLOYEE', D.eng),
  u('sushanth.nandigama', 'Saradhi Sushanth Nandigama', 'sushanth.nandigama@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('shanmukh.komma', 'Shanmukh Sai Komma', 'shanmukh.komma@gamyam.co', 'Senior Software Developer', 'EMPLOYEE', D.eng),
  u('sirisha.kola', 'Sirisha Kola', 'sirisha.kola@gamyam.co', 'Talent Acquisition Specialist', 'HR_ADMIN', D.hr),
  u('anjhanee.kunchanapalli', 'Sri Anjhanee Kunchanapalli', 'anjhanee.kunchanapalli@gamyam.co', 'Intern', 'EMPLOYEE', D.eng),
  u('manasa.gidugu', 'Sri Durga Manasa Gidugu', 'manasa.gidugu@gamyam.co', 'Intern', 'EMPLOYEE', D.eng),
  u('sujith.polamuri', 'Sujith Polamuri', 'sujith.polamuri@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('tarak.achanta', 'Tarak Achanta', 'tarak.achanta@gamyam.co', 'Software Developer', 'EMPLOYEE', D.eng),
  u('hasini.undapalli', 'Undapalli Hasini', 'hasini.undapalli@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
  u('prithvi.patapati', 'Venkata Prithvi Varma Patapati', 'prithvi.patapati@gamyam.co', 'Senior Software Engineer', 'MANAGER', D.eng),
  u('vinayak.rachha', 'Vinayak Ashok Rachha', 'vinayak.rachha@gamyam.co', 'Senior Software Developer', 'EMPLOYEE', D.eng),
  u('vinay.veeri', 'Vinay Chandra Lokesh Gowd Veeri', 'vinay.veeri@gamyam.co', 'Software Developer Intern', 'EMPLOYEE', D.eng),
  u('sai', 'V M V N SAITEJA', 'sai@gamyam.co', 'CEO', 'SUPER_ADMIN', D.hr),
  u('annapurna.yandapalli', 'Yandapalli Annapurna', 'annapurna.yandapalli@gamyam.co', 'Software Engineer', 'EMPLOYEE', D.eng),
];

export function getUsersByRole(role: User['role']): User[] {
  return mockUsers.filter((u) => u.role === role);
}

export function getUserById(id: string): User | undefined {
  return mockUsers.find((u) => u.id === id);
}

export function getAllUsers(): User[] {
  return [...mockUsers];
}

/** Add a new user (Super Admin only). In real app would persist to backend. */
export function addUser(user: Omit<User, 'id'>): User {
  const baseId = user.email.split('@')[0].replace(/\./g, '.') || 'user';
  let id = baseId;
  let n = 0;
  while (mockUsers.some((u) => u.id === id)) id = `${baseId}-${++n}`;
  const newUser: User = { ...user, id };
  mockUsers.push(newUser);
  return newUser;
}
