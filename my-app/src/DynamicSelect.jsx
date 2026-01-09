import { useState, useEffect } from 'react'; 
export default function DynamicSelect() {
    const [selectedClientId, setSelectedClientId] = useState(""); 
    const [selectedProjectId, setSelectedProjectid] = useState(""); 
    const [clientProjects, setClientProjects] = useState([]); 
    const clients = [
        
  {
    id: 1,
    name: "Acme Corporation",
  },
  {
    id: 2,
    name: "TechNova Solutions",
  },
  {
    id: 3,
    name: "GreenField Organics",
  }
    ];

    const projects = [
  {
    id: 101,
    title: "Inventory Management System",
    budget: 50000,
    status: "In Progress",
    clientId: 1
  },
  {
    id: 102,
    title: "Company Website Redesign",
    budget: 15000,
    status: "Completed",
    clientId: 1
  },
  {
    id: 103,
    title: "Mobile App Development",
    budget: 80000,
    status: "In Progress",
    clientId: 2
  },
  {
    id: 104,
    title: "Cloud Migration",
    budget: 60000,
    status: "Pending",
    clientId: 2
  },
  {
    id: 105,
    title: "Organic Supply Chain Platform",
    budget: 45000,
    status: "Planning",
    clientId: 3
  }
    ];

    useEffect(() => {
        if(selectedClientId) {
            setSelectedProjectid(""); 
            const result = projects.filter(ele => ele.clientId == selectedClientId); 
            setClientProjects(result); 
        }
    }, [selectedClientId]); 

    // helper function 
    const getClient = (clientId) => {
        return clients.find(ele => ele.id == clientId); 
    }

    // helper function 
    const getProject = (projectId) => {
        return projects.find(ele => ele.id == projectId); 
    }

    return (
        <div>
            <h2>Dynamic Select</h2>
            <div>
                <label>Select Client : </label>
                <select value={selectedClientId} onChange={e => setSelectedClientId(e.target.value)}>
                    <option value="">Select</option>
                    { clients.map((ele) => {
                        return <option key={ele.id} value={ele.id}> { ele.name } </option>
                    })}
                </select>
            </div>
            <div>
                <label>Select Project :</label>
                <select value={selectedProjectId} onChange={e => setSelectedProjectid(e.target.value)} disabled={selectedClientId == ""}>
                    <option value="">Select</option>
                    {clientProjects.map((ele) => {
                        return <option key={ele.id} value={ele.id}> { ele.title }</option>
                    })}
                </select>
                { (selectedClientId && selectedProjectId) && <p>You have selected client {getClient(selectedClientId)?.name} and project { getProject(selectedProjectId)?.title}  </p>}
            </div>
        </div>
    )
}