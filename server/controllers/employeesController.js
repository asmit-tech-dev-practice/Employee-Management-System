    const { db, client } = require('../db');

    async function listEmployees(req, res, next) {
    try {
        const employees = await db.listEmployees(client);
        res.json(employees);
    } catch (error) {
        next(error);
    }
    }

    async function getEmployee(req, res, next) {
    try {
        const employee = await db.findEmployeeById(client, req.params.id);

        if (!employee) {
        return res.status(404).json({ message: 'Employee not found' });
        }

        res.json(employee);
    } catch (error) {
        next(error);
    }
    }

    async function addEmployee(req, res, next) {
    try {
        const { id, name, dept } = req.body || {};

        if (!id || !name || !dept) {
        return res.status(400).json({ message: 'id, name, and dept are required' });
        }

        const existing = await db.findEmployeeById(client, id);
        if (existing) {
        return res.status(409).json({ message: 'Employee already exists' });
        }

        const added = await db.addEmployee(client, { id, name, dept });

        if (!added) {
        return res.status(500).json({ message: 'Could not add employee' });
        }

        res.status(201).json({ message: 'Employee added' });
    } catch (error) {
        next(error);
    }
    }

    async function deleteEmployee(req, res, next) {
    try {
        const deleted = await db.deleteEmployee(client, req.params.id);

        if (!deleted) {
        return res.status(404).json({ message: 'Employee not found' });
        }

        res.json({ message: 'Employee deleted' });
    } catch (error) {
        next(error);
    }
    }

    module.exports = {
    listEmployees,
    getEmployee,
    addEmployee,
    deleteEmployee,
    };