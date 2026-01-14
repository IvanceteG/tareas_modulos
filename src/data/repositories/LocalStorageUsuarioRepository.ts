import type { Usuario } from "../../types/index.ts";


export interface Repository<T> {
getAll(): T[];
getById(id: string): T | undefined;
create(item: Omit<T, "id"> & { id: string }): T;
update(id: string, item: Partial<T>): T | undefined;
delete(id: string): boolean;
}


const STORAGE_USUARIOS = "usuarios";


export const localStorageUsuarioRepositorio: Repository<Usuario> = {
getAll() {
const data = localStorage.getItem(STORAGE_USUARIOS);
return data ? JSON.parse(data) : [];
},


getById(id: string) {
const data = localStorage.getItem(STORAGE_USUARIOS);
const usuarios: Usuario[] = data ? JSON.parse(data) : [];
return usuarios.find(u => u.id === id);
},


create(item: Omit<Usuario, "id"> & { id: string }) {
const data = localStorage.getItem(STORAGE_USUARIOS);
const usuarios: Usuario[] = data ? JSON.parse(data) : [];
usuarios.push(item);
localStorage.setItem(STORAGE_USUARIOS, JSON.stringify(usuarios));
return item;
},


update(id: string, item: Partial<Usuario>) {
const data = localStorage.getItem(STORAGE_USUARIOS);
if (!data) return undefined;


const usuarios: Usuario[] = JSON.parse(data);
const index = usuarios.findIndex(u => u.id === id);
if (index === -1) return undefined;


usuarios[index] = { ...usuarios[index], ...item };
localStorage.setItem(STORAGE_USUARIOS, JSON.stringify(usuarios));
return usuarios[index];
},


delete(id: string) {
const data = localStorage.getItem(STORAGE_USUARIOS);
if (!data) return false;


const usuarios: Usuario[] = JSON.parse(data);
const nuevosUsuarios = usuarios.filter(u => u.id !== id);
if (usuarios.length === nuevosUsuarios.length) return false;


localStorage.setItem(STORAGE_USUARIOS, JSON.stringify(nuevosUsuarios));
return true;
}
};