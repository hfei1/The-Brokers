# Backend Server Setup

## Prerequisites

Ensure that you have the following:

- Python
- pip package manager
- Azure SQL Server credentials and .env / keys.py files (contact akao@ups.com for this)

## Setup Steps

1. Clone the repository:

```
git clone https://github.com/2025-UPS-Hackathon/The-Brokers.git
```

2. Create / activate a virtual environment:

```
python -m venv venv
# Linux / mac
source venv\Scripts\activate
# Windows
venv\Scripts\activate
```

3. Install libraries:

```
pip install -r Requirements.txt
```

## Running Backend

Run the backend:

```
python backend\backend.py
```

## Endpoints

<table>
  <tr>
    <th>Endpoint</th>
    <th>Method</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>/get_shipments</td>
    <td>GET</td>
    <td> Retrieves all shipments from the database.</td>
  </tr>
  <tr>
    <td>/create_shipments</td>
    <td>POST</td>
    <td>Inserts the provided shipments into the database.</td>
  </tr>
    <tr>
    <td>/purge</td>
    <td>GET</td>
    <td>Purges all shipments from the database.</td>
  </tr>
</table>
