import { Context } from "../context";
import { greeting } from "../resolvers/greeting";
import { createAccount } from "./createAccount";
import { deleteAccount } from "./deleteAccount";
import { fetchAccountById } from "./fetchAccountByID";
import { fetchAccountsByUserID } from "./fetchAccountsByUserID";
import { fetchUser } from "./fetchUser";
import { createUser } from "./createUser";
import { updateUser } from "./updateUser";
import { deleteUser } from "./deleteUser";
import { createTransaction } from "./createTransaction";
import { updateTransaction } from "./updateTransaction";
import { deleteTransaction } from "./deleteTransaction";
import { fetchTransactionsByAccountID } from "./fetchTransactionsByAccountID";
import { fetchTransactionByID } from "./fetchTransactionByID";
export const resolvers = {
  Query: {
    greeting: (): string => {
      return greeting();
    },
    fetchAccountByID: (
      parent: any,
      args: any,
      context: Context,
      info: any
    ): Promise<any> => {
      return fetchAccountById(parent, args, context, info);
    },
    fetchAccountsByUserID: (
      parent: any,
      args: any,
      context: Context,
      info: any
    ): Promise<any> => {
      return fetchAccountsByUserID(parent, args, context, info);
    },
    fetchUser: (
      parent: any,
      args: any,
      context: Context,
      info: any
    ): Promise<any> => {
      return fetchUser(parent, args, context, info);
    },
    fetchTransactionsByAccountID: (
      parent: any,
      args: any,
      context: Context,
      info: any
    ): Promise<any> => {
      return fetchTransactionsByAccountID(parent, args, context, info);
    },
    fetchTransactionByID: (
      parent: any,
      args: any,
      context: Context,
      info: any
    ): Promise<any> => {
      return fetchTransactionByID(parent, args, context, info);
    },
  },
  Mutation: {
    createAccount: (parent, args, context: Context, info) => {
      return createAccount(parent, args, context, info);
    },
    deleteAccount: (parent, args, context: Context, info) => {
      return deleteAccount(parent, args, context, info);
    },
    createUser: (parent, args, context: Context, info) => {
      return createUser(parent, args, context, info);
    },
    updateUser: (parent, args, context: Context, info) => {
      return updateUser(parent, args, context, info);
    },
    deleteUser: (parent, args, context: Context, info) => {
      return deleteUser(parent, args, context, info);
    },
    createTransaction: (parent, args, context: Context, info) => {
      return createTransaction(parent, args, context, info);
    },
    updateTransaction: (parent, args, context: Context, info) => {
      return updateTransaction(parent, args, context, info);
    },
    deleteTransaction: (parent, args, context: Context, info) => {
      return deleteTransaction(parent, args, context, info);
    },
  },
};
